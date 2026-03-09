import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { MailService } from '../mail/mail.service';
import * as bcrypt from 'bcryptjs';

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private mail: MailService,
  ) {}

  // ── Inscription client ──────────────────────────────
  async registerClient(email: string, firstName: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) {
      if (existing.isVerified) throw new ConflictException('Email déjà utilisé.');
      // Renvoi du code si compte non vérifié
      await this.sendOtp(existing.id, email, firstName);
      return { message: 'Code renvoyé. Vérifiez votre boîte email.' };
    }

    const user = await this.prisma.user.create({
      data: { email, firstName, role: 'CLIENT' },
    });

    await this.sendOtp(user.id, email, firstName);
    return { message: 'Inscription réussie. Vérifiez votre boîte email.' };
  }

  // ── Envoi / renouvellement OTP ──────────────────────
  private async sendOtp(userId: number, email: string, firstName: string) {
    // Invalider les anciens codes
    await this.prisma.otpCode.updateMany({
      where: { userId, used: false },
      data: { used: true },
    });

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 min

    await this.prisma.otpCode.create({
      data: { userId, code, expiresAt },
    });

    await this.mail.sendOtp(email, code, firstName);
  }

  // ── Vérification OTP ────────────────────────────────
  async verifyOtp(email: string, code: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Email introuvable.');

    const otp = await this.prisma.otpCode.findFirst({
      where: {
        userId: user.id,
        code,
        used: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!otp) throw new BadRequestException('Code invalide ou expiré.');

    // Marquer le code comme utilisé et vérifier le compte
    await this.prisma.otpCode.update({ where: { id: otp.id }, data: { used: true } });
    await this.prisma.user.update({ where: { id: user.id }, data: { isVerified: true } });

    return this.signToken(user.id, user.email, user.role);
  }

  // ── Connexion (renvoi OTP) ──────────────────────────
  async loginClient(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Aucun compte avec cet email.');

    await this.sendOtp(user.id, email, user.firstName);
    return { message: 'Code envoyé. Vérifiez votre boîte email.' };
  }

  // ── Génération JWT ──────────────────────────────────
  private signToken(userId: number, email: string, role: string) {
    const payload = { sub: userId, email, role };
    const token = this.jwt.sign(payload);
    return { accessToken: token, role };
  }

  // ── Validation JWT (utilisé par le guard) ──────────
  async validateJwtPayload(payload: { sub: number }) {
    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user || !user.isVerified) return null;
    return user;
  }
}

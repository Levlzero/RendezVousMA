import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: nodemailer.Transporter;

  constructor(private config: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.config.get('SMTP_HOST'),
      port: Number(this.config.get('SMTP_PORT') ?? 587),
      secure: false,
      auth: {
        user: this.config.get('SMTP_USER'),
        pass: this.config.get('SMTP_PASS'),
      },
    });
  }

  async sendOtp(to: string, code: string, firstName: string): Promise<void> {
    const from = this.config.get<string>('EMAIL_FROM') ?? 'RendezVous.ma <noreply@rendezvous.ma>';
    try {
      await this.transporter.sendMail({
        from,
        to,
        subject: `${code} — Votre code de vérification RendezVous.ma`,
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:auto;">
            <h2 style="color:#2D7A4F;">Bonjour ${firstName} 👋</h2>
            <p>Voici votre code de vérification :</p>
            <div style="font-size:36px;font-weight:bold;letter-spacing:8px;color:#1C2B20;
                        background:#F2F1EC;padding:20px;border-radius:12px;text-align:center;
                        margin:24px 0;">
              ${code}
            </div>
            <p style="color:#6B7F70;font-size:14px;">
              Ce code expire dans <strong>15 minutes</strong>.<br>
              Si vous n'avez pas demandé ce code, ignorez cet email.
            </p>
            <hr style="border:none;border-top:1px solid #E8E6DF;margin:24px 0;" />
            <p style="color:#9BAAA0;font-size:12px;">RendezVous.ma — Réservez vos prestations au Maroc</p>
          </div>
        `,
      });
    } catch (err) {
      this.logger.error(`Failed to send OTP to ${to}`, err);
      throw err;
    }
  }
}

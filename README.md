# RendezVous.ma

> Marketplace de prise de rendez-vous entre prestataires de services (coiffure, esthétique, shooting, massage…) et clients au Maroc.

## Avancement

| # | Feature | Statut |
|---|---------|--------|
| 0 | Initialisation projet + repo Git | ✅ |
| 1 | Design system (tokens + composants) | ✅ |
| 2 | Auth Client (email + OTP) | ✅ |
| 3 | Auth Prestataire (email + code d'accès) | ⬜ |
| 4A | Profil prestataire (formulaire) | ⬜ |
| 4B | Upload photos portfolio | ⬜ |
| 5A | Recherche & liste résultats | ⬜ |
| 5B | Filtres avancés + carte Google Maps | ⬜ |
| 6 | Fiche prestataire publique | ⬜ |
| 7A | Calendrier disponibilités (pro) | ⬜ |
| 7B | Réservation créneau (client) | ⬜ |
| 8 | Dashboard prestataire | ⬜ |
| 9 | Rappels WhatsApp automatiques | ⬜ |
| 10 | Système d'avis post-RDV | ⬜ |
| 11 | Abonnements prestataires (tiers) | ⬜ |
| 12 | Interface bilingue FR/AR + RTL | ⬜ |

Légende : ⬜ À faire · 🔄 En cours · ✅ Validé

---

## Quickstart

### Prérequis
- Node.js 20+
- Docker + Docker Compose
- Git

### Option A — Lancement complet via Docker (recommandé)

```bash
git clone https://github.com/votre-org/rendezvousma.git
cd rendezvousma

cp .env.example .env
# → Remplir les valeurs dans .env

docker-compose up -d
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:3001/api |
| pgAdmin (optionnel) | http://localhost:5050 |

```bash
# Avec pgAdmin
docker-compose --profile tools up -d
```

### Option B — Lancement manuel (développement)

```bash
cp .env.example backend/.env

# Services DB + Redis
docker-compose up -d postgres redis

# Backend (port 3001)
cd backend && npm install && npm run start:dev

# Frontend (port 3000) — dans un autre terminal
cd frontend && npm install && npm run dev
```

---

## Variables d'environnement

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | URL PostgreSQL |
| `REDIS_URL` | URL Redis |
| `JWT_SECRET` | Clé secrète JWT (générer avec `openssl rand -base64 32`) |
| `SMTP_HOST` | Serveur SMTP |
| `SMTP_USER` | Email expéditeur |
| `SMTP_PASS` | Mot de passe app email |
| `WHATSAPP_TOKEN` | Token WhatsApp Cloud API (Meta) |
| `WHATSAPP_PHONE_ID` | Phone Number ID (Meta Business) |
| `GOOGLE_MAPS_KEY` | Clé API Google Maps |
| `UPLOADS_PATH` | Chemin local pour les photos (ex: `./uploads`) |

Voir `.env.example` pour toutes les valeurs.

---

## Structure du projet

```
rendezvousma/
├── backend/              # NestJS API (port 3001)
│   ├── src/
│   │   ├── auth/         # Authentification, JWT, OTP
│   │   ├── users/        # Gestion utilisateurs
│   │   ├── providers/    # Profils prestataires
│   │   ├── bookings/     # Réservations
│   │   ├── notifications/# WhatsApp + Email
│   │   ├── search/       # Recherche prestataires
│   │   ├── storage/      # Upload photos
│   │   └── prisma/       # PrismaService (global)
│   └── prisma/
│       └── schema.prisma # Schéma base de données
├── frontend/             # Next.js (port 3000)
│   └── src/
│       └── app/
├── docker-compose.yml    # Stack complète : PostgreSQL + Redis + Backend + Frontend (+ pgAdmin optionnel)
├── .env.example          # Variables d'environnement à copier
└── README.md
```

---

## Stack technique

| Couche | Technologie |
|--------|------------|
| Frontend | Next.js 15 + TailwindCSS |
| Backend | NestJS + TypeScript |
| Base de données | PostgreSQL + Prisma ORM |
| Cache | Redis |
| Auth | JWT + OTP email (6 chiffres) |
| Notifications | WhatsApp Cloud API (Meta) |
| Photos | Stockage local `/uploads` (v1) |
| Cartes | Google Maps API |

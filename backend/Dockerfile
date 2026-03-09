FROM node:22-alpine AS base
WORKDIR /app
# OpenSSL requis par le query engine Prisma sur Alpine
RUN apk add --no-cache openssl

# ── Dépendances ──
FROM base AS deps
COPY package*.json ./
RUN npm ci

# ── Build ──
FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npx prisma generate
RUN npm run build

# ── Production ──
FROM base AS runner
ENV NODE_ENV=production

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/generated ./generated
COPY --from=builder /app/prisma ./prisma
COPY package*.json ./

EXPOSE 3001
CMD ["node", "dist/main.js"]

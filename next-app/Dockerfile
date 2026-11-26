FROM node:24-alpine AS builder

WORKDIR /next-app

COPY package*.json ./
RUN npm ci

COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Build Next.js
RUN mkdir -p public && npm run build


FROM node:24-alpine AS runner

WORKDIR /next-app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

COPY --from=builder /next-app/package*.json ./
COPY --from=builder /next-app/node_modules ./node_modules
COPY --from=builder /next-app/.next ./.next
COPY --from=builder /next-app/public ./public

# Prisma files
COPY --from=builder /next-app/prisma ./prisma
COPY --from=builder /next-app/prisma.config.ts ./prisma.config.ts
COPY --from=builder /next-app/src/generated/prisma ./src/generated/prisma

EXPOSE 3000

CMD ["npm", "run", "start"]
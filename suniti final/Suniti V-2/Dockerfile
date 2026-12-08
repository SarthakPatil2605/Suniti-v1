# ==========================================
# Stage 1: Install dependencies & generate Prisma Client
# ==========================================
FROM node:20-slim AS builder

WORKDIR /app

# Install build tools (for native bcrypt) & OpenSSL (for Prisma)
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssl \
    ca-certificates \
    python3 \
    make \
    g++ \
  && rm -rf /var/lib/apt/lists/*

# Install dependencies first to leverage Docker layer caching
COPY package.json package-lock.json ./
RUN npm ci

# Copy Prisma schema & migrations, then generate Prisma Client
COPY prisma ./prisma
RUN npx prisma generate

# ==========================================
# Stage 2: Production runtime image
# ==========================================
FROM node:20-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=5000

# Install OpenSSL and CA certificates required by Prisma Client at runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssl \
    ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# Copy installed modules (including generated Prisma Client & CLI for migrations)
COPY --from=builder /app/node_modules ./node_modules
COPY package.json package-lock.json ./
COPY prisma ./prisma
COPY src ./src

# Run as non-root user for security
RUN chown -R node:node /app
USER node

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 5000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "src/server.js"]

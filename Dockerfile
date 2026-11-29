# =========================================================================
# BATU SÜRÜCÜ KURSU — DOKPLOY DOCKERFILE
# Çok aşamalı Bun build → yalnızca derlenmiş kod + sunucu (stateless)
# =========================================================================

FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile --ignore-scripts || bun install --ignore-scripts
COPY . .
RUN bun run build

FROM oven/bun:1-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    PORT=3000
COPY package.json bun.lock* ./
RUN bun install --production --ignore-scripts || bun install --production --ignore-scripts --no-save
COPY --from=build /app/dist ./dist
COPY server ./server

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD bun -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

USER bun
CMD ["bun", "server/index.ts"]

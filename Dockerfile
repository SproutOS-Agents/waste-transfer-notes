# Deps come from a shared base image so 100 projects share one npm install.
# Build it once:  docker build -t sprout-business-base ops/scaffold/base
FROM sprout-business-base:latest AS build
WORKDIR /app
COPY . .
# NEXT_PUBLIC_* is inlined at build time, so it has to be an ARG.
ARG NEXT_PUBLIC_HOST_URL=http://localhost
ENV NEXT_PUBLIC_HOST_URL=$NEXT_PUBLIC_HOST_URL
RUN npm run build

FROM node:24-bookworm-slim AS run
WORKDIR /app
# HOSTNAME=0.0.0.0 matters: Next standalone otherwise binds only the container
# hostname, so 127.0.0.1 refuses connections and the healthcheck never passes --
# and Traefik silently skips containers that are not healthy.
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3000
# The slim image has no curl, so healthcheck via node itself.
HEALTHCHECK --interval=10s --timeout=5s --start-period=15s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]

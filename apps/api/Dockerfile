# Build stage: compile shared schemas, then API
FROM node:26-slim AS build
WORKDIR /app

COPY packages/shared/package*.json packages/shared/tsconfig.json ./packages/shared/
RUN cd packages/shared && npm ci
COPY packages/shared/src ./packages/shared/src
RUN cd packages/shared && npx tsc -b

COPY apps/api/package*.json apps/api/tsconfig.json ./apps/api/
RUN cd apps/api && npm ci
COPY apps/api/src ./apps/api/src
RUN cd apps/api && npx tsc -b

# Production runtime stage
FROM node:26-slim
ENV NODE_ENV=production
WORKDIR /app

COPY packages/shared/package*.json ./packages/shared/
RUN cd packages/shared && npm ci --omit=dev
COPY --from=build /app/packages/shared/dist ./packages/shared/dist

COPY apps/api/package*.json ./apps/api/
RUN cd apps/api && npm ci --omit=dev
COPY --from=build /app/apps/api/dist ./apps/api/dist

RUN mkdir -p /var/lib/portfolio-uploads && chown node:node /var/lib/portfolio-uploads

WORKDIR /app/apps/api
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]

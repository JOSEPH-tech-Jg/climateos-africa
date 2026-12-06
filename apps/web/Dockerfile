# syntax=docker/dockerfile:1

FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/web/package.json apps/web/package.json
COPY packages ./packages
RUN npm ci --workspace=apps/web --include-workspace-root

FROM deps AS build
WORKDIR /app
COPY apps/web ./apps/web
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build --workspace=apps/web

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
RUN addgroup -S climateos && adduser -S climateos -G climateos
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/apps/web ./apps/web
COPY --from=build /app/packages ./packages
WORKDIR /app/apps/web
USER climateos
EXPOSE 3020
ENV PORT=3020
CMD ["npm", "run", "start", "--", "-p", "3020"]

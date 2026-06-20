# ---- Build stage: compile the Angular app ----
# Angular 15 requires Node 18 (does not support Node 20+)
FROM node:18-alpine AS build
WORKDIR /app

# Install dependencies from the lockfile for reproducible builds.
# --legacy-peer-deps is required: the project mixes Angular 15 core with
# Angular 18 CDK/Material/CLI, which npm's strict peer resolution rejects.
COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

# Build the production bundle -> dist/booking-car
COPY . .
RUN npm run build -- --configuration production

# ---- Runtime stage: serve static files with nginx ----
FROM nginx:alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/booking-car /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

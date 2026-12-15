# ── Stage 1: Build the static site ──────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci --silent

COPY . .

# Public values baked into the bundle at build time (Vite inlines import.meta.env).
ARG VITE_SITE_URL=
ARG VITE_APP_URL=
ARG VITE_LEADS_URL=
ARG VITE_SALES_EMAIL=
ARG VITE_GOOGLE_SITE_VERIFICATION=
ARG VITE_BING_SITE_VERIFICATION=
ENV VITE_SITE_URL=$VITE_SITE_URL \
    VITE_APP_URL=$VITE_APP_URL \
    VITE_LEADS_URL=$VITE_LEADS_URL \
    VITE_SALES_EMAIL=$VITE_SALES_EMAIL \
    VITE_GOOGLE_SITE_VERIFICATION=$VITE_GOOGLE_SITE_VERIFICATION \
    VITE_BING_SITE_VERIFICATION=$VITE_BING_SITE_VERIFICATION

RUN npm run build

# ── Stage 2: Serve with nginx ───────────────────────────────────────────────
FROM nginx:1.27-alpine
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

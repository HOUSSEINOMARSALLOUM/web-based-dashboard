# Deployment Guide for AgentCore Dashboard

## deploying to Google Cloud Platform (Cloud Run)

This application is designed to be deployed as a serverless container on Google Cloud Run.

### Prerequisites

1. Google Cloud SDK installed (`gcloud`).
2. Docker installed (for building the container image).
3. A GCP Project with Cloud Run API enabled.

### Steps

1. **Build the Docker Image**
   Create a `Dockerfile` in the root (if not present):
   ```dockerfile
   FROM node:18-alpine AS base

   FROM base AS deps
   WORKDIR /app
   COPY package.json package-lock.json ./
   RUN npm ci

   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build

   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV production
   COPY --from=builder /app/public ./public
   COPY --from=builder /app/.next/standalone ./
   COPY --from=builder /app/.next/static ./.next/static

   EXPOSE 3000
   ENV PORT 3000
   CMD ["node", "server.js"]
   ```

2. **Submit Build to Cloud Build**
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/agent-dashboard
   ```

3. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy agent-dashboard \
     --image gcr.io/YOUR_PROJECT_ID/agent-dashboard \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

## Scalability & Real-time

- **WebSockets**: For real-time updates (e.g., live agent chats), use a separate WebSocket service or integrate a Pub/Sub mechanism. Cloud Run supports WebSockets but requires session affinity for long-lived connections.
- **Database**: Connect to a managed PostgreSQL (Cloud SQL) or Firestore instance.

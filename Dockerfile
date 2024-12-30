# Install dependencies
FROM node:20-alpine AS deps

WORKDIR /opt/app

# Copy package.json and yarn.lock (or package-lock.json)
COPY package.json yarn.lock ./

# Install dependencies only if package.json or yarn.lock have changed
RUN yarn install --no-frozen-lockfile

###
# Build the app
FROM deps AS builder
WORKDIR /opt/app

# Copy rest of the app
COPY . .

# Build the app
RUN yarn build

###
# Run the app with PM2
FROM node:20-alpine AS production
WORKDIR /opt/app

# Expose ports
EXPOSE 8000

# Environment variables
ENV PORT=8000
ENV HOST=0.0.0.0
ENV NODE_ENV=production

# Use PM2 to run the app
RUN yarn global add pm2

# Copy the necessary files from the builder
COPY --from=builder /opt/app/node_modules ./node_modules
COPY --from=builder /opt/app/public ./public
COPY --from=builder /opt/app/.next ./.next

CMD ["pm2-runtime", "start", "node_modules/.bin/next", "--", "start"]

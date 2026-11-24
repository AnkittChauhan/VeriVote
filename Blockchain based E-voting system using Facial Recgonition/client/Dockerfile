FROM node:18-bookworm-slim

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install dependencies using legacy peer deps to resolve MUI/React 18 peer constraints
RUN npm install --legacy-peer-deps

# Copy application source
COPY . .

EXPOSE 3000

ENV PORT=3000
ENV WDS_SOCKET_PORT=0
ENV WATCHPACK_POLLING=true

CMD ["npm", "start"]

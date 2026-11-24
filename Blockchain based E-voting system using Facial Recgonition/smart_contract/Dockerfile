FROM node:18-bookworm-slim

WORKDIR /app

# Copy dependency manifest
COPY package*.json ./
RUN npm install

# Copy contract artifacts and scripts
COPY . .

CMD ["node", "deploy-ethers.cjs"]

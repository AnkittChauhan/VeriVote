FROM node:18-bookworm-slim

WORKDIR /app

# Install Python runtime and numpy via Debian package manager (fast & precompiled)
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-numpy \
    && rm -rf /var/lib/apt/lists/*

# Copy package descriptors
COPY package*.json ./

# Install Node dependencies
RUN npm install

# Copy application source
COPY . .

# Expose backend port
EXPOSE 1322

ENV PORT=1322
ENV NODE_ENV=development

CMD ["npm", "start"]

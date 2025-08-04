FROM node:18
# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY api-gateway/package*.json ./

# Copy shared for local package reference
COPY shared /usr/src/shared

# Build shared library
WORKDIR /usr/src/shared
RUN npm install
RUN npm run build

# Back to auth service
WORKDIR /usr/src/app

# Install dependencies
RUN npm install

# Global dev tools
RUN npm install -g ts-node-dev typescript

# Copy rest of api-gateway source
COPY api-gateway .

# Link shared library
RUN ln -s /usr/src/shared /usr/src/app/node_modules/shared-utils

# Start command
CMD ["npm", "run", "start:dev"]

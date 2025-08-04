FROM node:18
# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY auth-service/package*.json ./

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

# Copy rest of auth-service source
COPY auth-service .

# Link shared library
RUN ln -s /usr/src/shared /usr/src/app/node_modules/shared-utils

# Start command for development
CMD ["npm", "run", "start:dev"]

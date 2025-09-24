# Use Node 20 Debian-based image to avoid musl/native binary issues
FROM node:20-bullseye

# Set working directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json .

# Copy the rest of the application
COPY . .

# Install packages
RUN npm install

# Expose Next.js default port
EXPOSE 3001
# Run the backend node application
CMD ["npm", "run","dev"]
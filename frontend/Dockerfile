# Use Node 20 Debian-based image to avoid musl/native binary issues
FROM node:20-bullseye

# Set working directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json .

# Copy the rest of the application
COPY . .

# Install packages
RUN npm install  &&  npm i --save-dev @types/node 


# Run Next.js as node application
EXPOSE 3000

CMD ["npm", "run","dev"]

# --- STAGE 1: Build the Angular Application ---
# Use a recent official Node.js image to build the app
FROM node:20-alpine AS build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json and install dependencies
# This layer is cached well, speeding up subsequent builds if dependencies don't change
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the source code
COPY . .

# Build the Angular application in production mode
# The output path is typically 'dist/my-angular-app' for a new Angular CLI project
RUN npm run build -- --configuration production

# --- STAGE 2: Serve the Application using Nginx ---
# Use a small, high-performance Nginx image
FROM nginx:stable-alpine AS final

# Copy the production build output from the 'build' stage
# Replace 'my-angular-app' below if your project name is different
# COPY --from=build /app/dist/my-angular-app /usr/share/nginx/html
COPY --from=build /app/dist/my-angular-app/browser /usr/share/nginx/html

# Expose port 80, the default port for Nginx
EXPOSE 80

# Command to start Nginx, which serves the application
CMD ["nginx", "-g", "daemon off;"]
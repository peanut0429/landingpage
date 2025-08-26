FROM node:24.6.0 AS build
WORKDIR /app
# pre-copy/cache package*.json for pre-downloading dependencies and only redownloading them in subsequent builds if they change
COPY package*.json ./
RUN yarn
COPY . .
RUN yarn run build

FROM nginx:1-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
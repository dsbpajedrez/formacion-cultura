FROM node:16.11.0-alpine
ARG BRANCH

# set working directory
WORKDIR /app

# add /app/node_modules/.bin to $PATH
# ENV PATH /app/node_modules/.bin:$PATH

# install app dependencies
COPY package*.json ./


RUN npm install


# add app
COPY . ./
COPY .env.${BRANCH} /app/.env
RUN npm run build
RUN rm -rf ./node_modules
RUN npm install -g serve

# new
EXPOSE 3179
CMD ["serve", "-s", "build/", "-p", "3179"]

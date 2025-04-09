FROM node:21.6.2

RUN apt-get update; \
    apt-get -y install git

RUN mkdir /app
RUN git config --global --add safe.directory /app

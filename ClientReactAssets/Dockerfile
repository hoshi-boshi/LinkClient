# Use full Node image (glibc) to avoid musl/WASM issues
FROM node:20 AS deploy

WORKDIR /app

# Install pnpm (optional, recommended)
RUN corepack enable

# Copy package manifests first for caching
COPY package.json pnpm-lock.yaml* ./

# Install dependencies
RUN pnpm install

# Copy source code
COPY . .

RUN npm run build

ARG GITHUB_USERNAME
ARG GITHUB_EMAIL
ARG GITHUB_TOKEN

RUN git config --global user.name "${GITHUB_USERNAME}" \
 && git config --global user.email "${GITHUB_EMAIL}"

ENV GITHUB_TOKEN=${GITHUB_TOKEN}

RUN npm run deploy

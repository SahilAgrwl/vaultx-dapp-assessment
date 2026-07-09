# Sandboxed dev/build environment for the VaultX dApp.
# The container is the security boundary: all install/build/run happens in here,
# never on your host. Runs as the non-root `node` user, no host secrets mounted.
#
# Vite 5 requires Node >=18; we pin Node 20 LTS on a slim Debian base.
FROM node:20-bookworm-slim

# App directory, owned by the built-in non-root `node` user.
WORKDIR /app
RUN chown -R node:node /app
USER node

# Install dependencies first (better layer caching). No lockfile ships with the
# project, so this is `npm install`, not `npm ci`.
#
# Install scripts (lifecycle hooks) ARE allowed here on purpose: esbuild/swc need
# their postinstall to set up native binaries, and the container is the sandbox —
# anything a hook does is confined to this container, not your machine.
# To harden further, change the line below to add `--ignore-scripts` (you may then
# need `npm rebuild esbuild` for the dev server to start).
COPY --chown=node:node package.json ./
RUN npm install --no-audit --no-fund

# Copy the rest of the source. When using docker-compose this is shadowed by the
# bind mount, but it keeps a plain `docker build` + `docker run` working too.
COPY --chown=node:node . .

# Vite dev (5173) and preview (4173) servers.
EXPOSE 5173 4173

# Default: start the dev server. vite.config.js already binds host 0.0.0.0 inside
# the container; compose maps it to 127.0.0.1 on your host only.
CMD ["npm", "run", "dev"]

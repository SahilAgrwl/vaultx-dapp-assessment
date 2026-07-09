# Running VaultX in a sandbox

Run it inside the provided container so nothing executes on your host.

## Prerequisites
- Docker Desktop (Windows/Mac) or Docker Engine + the Compose plugin (Linux).

## Quick start (dev server with hot reload)
```sh
docker compose up --build
```
Then open <http://localhost:5173>. Edits to `src/` reload live. Stop with `Ctrl+C`.

## Production build / preview
```sh
docker compose run --rm app npm run build     # outputs to ./dist
docker compose up app                          # or: docker compose run --rm --service-ports app npm run serve
```

## Shell inside the sandbox
```sh
docker compose run --rm app sh
```

## Tear down (removes the container and the in-container node_modules volume)
```sh
docker compose down -v
```

## What this setup protects
- All install/build/run happens **inside the container**, never on your host.
- Runs as the non-root `node` user.
- `node_modules` lives in a Docker volume, so untrusted packages never touch your host disk.
- Dev/preview ports are published to `127.0.0.1` only — not exposed to your LAN.

## What it does NOT do
- The container has **outbound network** (the dApp needs blockchain RPCs, 1inch, CoinGecko).
  For maximum paranoia, add an egress allowlist or run with `--network none` for build-only steps.
- Do **not** put real private keys or API secrets in `docker-compose.yml` or a mounted `.env`.
- For extra hardening, add `--ignore-scripts` to the `npm install` in the `Dockerfile`
  (you may then need `npm rebuild esbuild`).

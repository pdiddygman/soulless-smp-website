# Soulless SMP Website

Static promotional website for the Soulless SMP Minecraft Java server.

## Server

- Edition: Minecraft Java
- Version: 1.21.11
- IP: `soulless.bubbablaze.com`

## Cloudflare Pages

Use these settings when connecting the GitHub repository to Cloudflare Pages:

- Framework preset: None
- Build command: leave blank
- Build output directory: `/`
- Root directory: `/`

After GitHub is connected to Cloudflare Pages, every push to the production branch will update the live website.

The `_redirects` file blocks direct web access to the server Skript files when Cloudflare Pages serves the repo root.

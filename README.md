# Soulless SMP Website

Static promotional website for the Soulless SMP Minecraft Java server.

## Server

- Edition: Minecraft Java
- Version: 1.21.11
- IP: `soulless.bubbablaze.com`

## Cloudflare Workers

Use these settings when importing the GitHub repository with Workers Builds:

- Project name: `soulless-smp-website`
- Production branch: `main`
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Root directory: leave blank

The `wrangler.jsonc` file deploys the repository root as Workers static assets. The `.assetsignore` file prevents development files and Minecraft server scripts from being uploaded.

After GitHub is connected with Workers Builds, every push to `main` updates the live website.

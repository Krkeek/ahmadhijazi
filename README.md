# ahmadhijazi.de

Personal website of Ahmad Hijazi, Full Stack Engineer. German and English, built with Angular.

| Folder | Content                                    |
| ------ | ------------------------------------------ |
| `web/` | The Angular app                            |
| `api/` | Planned: ASP.NET Core backend, not started |

## Run it

You need the Node version in `web/.nvmrc`.

```bash
cd web
npm install
npm start        # http://localhost:4200
npm run ci       # every check that GitHub runs
```

The architecture and the code rules are in [CLAUDE.md](CLAUDE.md).

## Deployment

Cloudflare builds and deploys every merge to `main` to https://www.ahmadhijazi.de, and gives every pull request its own
preview address. The settings are in `web/wrangler.jsonc`, the security headers in `web/public/_headers`.

`main` is protected: changes go in through a pull request, with green checks, as one squashed commit.

# JB³ — Corporate Website and OS³ Product Showcase

**The public-facing JB³ corporate web application**, associated with [jb3ai.com](https://jb3ai.com), built with React, TypeScript and Vite. **JB³** is the public brand, while **JB³Ai** remains appropriate for formal references. **OS³** is a product platform within the wider JB³ portfolio, not the name for every JB³ project.

## Repository scope

The repository includes marketing and product-information pages alongside demonstrations and other web assets. The current `src/App.tsx` imports page modules including:

- `HomePage`, `AppsListPage`, `OS3DashInfoPage` and `ServicesHubPage`.
- `AdvisoryPage`, `ContactPage`, `BrochuresPage` and `VideoVaultPage`.
- `DemoSignupPage`, `DemoPortalPage`, `DemoWorkspacePage` and policy/detail pages.
- Lazily loaded application UI modules such as VoiceGrid, NeuralCore, MediaLab and MotionLab.

A page or component appearing in source is **not evidence that the underlying product, AI service, authentication or demo integration is production-ready**. The site and separate application repositories have their own implementation status.

Relevant paths and resources:

- `src/`: current application pages, components, services, content and layouts.
- `public/`, `media/` and `data/`: static media, documents and supporting assets.
- `vite.config.ts`: Vite build options and build-commit/date markers.
- `DEPLOY_CPANEL.md`, `DEPLOY_LOCAL_FTP.md`: deployment-related notes.
- `SESSION_STATE.md` and `system-audit-implementation-plan.md`: historical status and audit notes.

## Local setup

Requires Node.js and npm.

```bash
npm install
npm run dev
```

`vite.config.ts` configures the development server on port 3000 and binds to `0.0.0.0`. Use a trusted network and appropriate firewall settings.

Build and preview:

```bash
npm run build
npm run preview
```

The production build script runs TypeScript checking followed by Vite compilation. The expected deployable frontend output is `dist/`. A full build, test run, live-site verification and review of all included assets were not performed during this README update.

## Deployment: verify the active release process

**The repository's deployment notes are not fully consistent and should not be treated as current proof of production procedure.** In particular:

- `DEPLOY_CPANEL.md` describes Git-based release from `main` through cPanel, with a built `dist/` directory published.
- `DEPLOY_LOCAL_FTP.md` and PowerShell scripts provide other deployment tooling.
- `SESSION_STATE.md` is dated 5 March 2026 and references Render and an older status snapshot.

Before deploying, confirm the actual hosting target, release branch or approved commit, deployment method, and published build directory. Do not assume that pushing to GitHub updates the live website. The presence of static subpaths such as `/nms` does not establish a functional or secured NMS backend.

## Security and production readiness

- Never commit API keys, tokens, customer data or service credentials. A browser-exposed Vite environment variable is **not** a safe secret-storage mechanism.
- Review AI integrations and API-key handling before enabling them for public users.
- Verify authentication, access controls, contact forms, page content, security headers and third-party links in the actual deployed environment.
- Keep production changes separate from documentation-only work and validate a fresh build before releasing.

## Related JB³ work

- [JB³ GitHub profile](https://github.com/JB3Ai/JB3Ai)
- [Founder portfolio source](https://github.com/JB3Ai/JB_PROFILE_WEBSHOWCASE_VSCODE) — separate site associated with [jonoblackburn.com](https://jonoblackburn.com).

This README documents the repository's source and current maintenance precautions; it does not certify the operational state of all JB³ products or the live website.

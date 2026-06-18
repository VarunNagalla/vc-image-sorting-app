# Developer Guide

## Requirements

- Node.js 22+
- npm 11+
- Git
- Windows for NSIS installer builds

## Setup

```powershell
git clone https://github.com/VarunNagalla/vc-image-sorting-app.git
cd vc-image-sorting-app
npm install
```

## Run

```powershell
npm start
```

## Source checks

```powershell
npm run check
npm audit
```

## Build installer

```powershell
npm run dist
```

Output:

```text
release/VC-Image-Sorting-Setup-1.0.0.exe
```

## Update dependencies

Check current versions and advisories:

```powershell
npm outdated
npm audit
```

Do not publish a build with known Electron runtime advisories.

## Version release

1. Update `version` in `package.json`.
2. Update documentation if behavior changed.
3. Run all checks in `docs/TESTING.md`.
4. Build the installer.
5. Calculate SHA-256.
6. Commit and push.
7. Create a GitHub release and upload the installer.
8. Include the SHA-256 hash in release notes.

## Main files

- `index.html`: application structure
- `styles.css`: responsive interface
- `app.js`: analysis, ranking, UI, export
- `desktop/main.cjs`: secure desktop shell
- `package.json`: build metadata

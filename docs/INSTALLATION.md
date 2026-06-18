# Installation Guide

## Supported systems

- Windows 10, 64-bit
- Windows 11, 64-bit

Recommended:

- 8 GB RAM minimum
- 16 GB RAM for larger photo sessions
- 500 MB free disk space for installation
- Additional space for exported images

## Install from GitHub

1. Open the project's [Releases page](https://github.com/VarunNagalla/vc-image-sorting-app/releases).
2. Open the latest release.
3. Download `VC-Image-Sorting-Setup-<version>.exe`.
4. Run the installer.
5. Choose the installation directory if desired.
6. Complete installation and open **VC Image Sorting** from the desktop or Start menu.

## Windows SmartScreen

The installer is currently not code-signed. Windows may display **Windows protected your PC**.

If the installer was downloaded from the official repository:

1. Select **More info**.
2. Confirm the publisher is shown as unknown because the installer is unsigned.
3. Select **Run anyway**.

Do not bypass SmartScreen for an installer obtained from another source.

## Verify the installer hash

Each GitHub release should include a SHA-256 hash in the release notes. To verify locally:

```powershell
Get-FileHash .\VC-Image-Sorting-Setup-1.0.0.exe -Algorithm SHA256
```

Compare the result with the value published in the release.

## Portable browser version

Developers can run the web interface locally:

```powershell
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000
```

Do not open `index.html` through `file:///`; the local WebAssembly face model requires an HTTP origin.

## Uninstall

1. Open **Settings**.
2. Select **Apps** and then **Installed apps**.
3. Find **VC Image Sorting**.
4. Select **Uninstall**.

The application does not maintain a cloud account or remote photo library.

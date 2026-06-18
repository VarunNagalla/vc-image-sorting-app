# iPad Installation Guide

## Requirements

- A recent iPadOS version
- Safari
- Internet access for the first load
- Sufficient free storage for the local AI model and selected photos

## Install

1. Open [https://varunnagalla.github.io/vc-image-sorting-app/](https://varunnagalla.github.io/vc-image-sorting-app/) in **Safari**.
2. Allow the first page load to complete.
3. Tap the **Share** button.
4. Scroll down and select **Add to Home Screen**.
5. Confirm the name **VC Image Sorting**.
6. Tap **Add**.
7. Open the new icon from the iPad Home Screen.

## Offline use

The application shell, AI model, and WebAssembly runtime are cached after they are successfully loaded. Open the installed app once while online before relying on offline mode.

Imported photos remain local to Safari/iPadOS. The app does not upload them.

## iPad limitations

- Imports are limited to 100 photos per batch to reduce memory pressure.
- The iPad photo picker may not expose normal desktop-style folder selection.
- Use **Add photos** to select multiple images from Photos or Files.
- ZIP and folder export behavior depends on iPadOS and Safari.
- Very large originals may still exceed available tablet memory.
- Keep originals in Photos, Files, or external storage until selection is complete.

## Updates

The PWA checks the public website for updated application files. If an update does not appear:

1. Close the installed app.
2. Open the website in Safari.
3. Refresh the page.
4. Reopen the Home Screen app.

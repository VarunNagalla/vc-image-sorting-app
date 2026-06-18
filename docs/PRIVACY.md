# Privacy Guide

## Summary

VC Image Sorting is local-first. It does not require an account and does not upload selected photos.

## What the app reads

Only files or folders explicitly selected or dropped by the user.

For each image, the app may derive:

- dimensions and file size
- overall brightness, contrast, color, and sharpness
- face landmarks and blendshape values
- eye, blink, gaze, smile, and expression scores
- similarity hashes
- shortlist state

## Where data is stored

Analysis state is kept in memory for the current session. The app does not write a database or upload analysis results.

Exports occur only when the user:

- saves selected files to a chosen folder, or
- creates a ZIP download.

## Network behavior

The installed application uses a loopback-only local server to load its bundled interface, WebAssembly runtime, and AI model.

The interface contains no:

- analytics
- telemetry
- advertising
- remote fonts
- remote scripts
- cloud AI requests

## Closing the app

Closing the application releases the in-memory analysis session. Original photos remain unchanged.

## Photo deletion

The app does not delete original photos.

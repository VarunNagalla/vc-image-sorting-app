# VC Image Sorting app

A private, browser-based photo culling application. Import a full shoot and VC Image Sorting app will:

- import either individual photos or an entire folder;
- detect faces locally with MediaPipe Face Landmarker;
- score open eyes, blinks, facial expressions, gaze, smiles, candid moments, and group timing;
- rank facial expression before lighting for people and burst shots;
- score face sharpness separately from overall sharpness;
- score sharpness, exposure, contrast, resolution, color, and framing;
- change its ranking based on the intended use;
- filter weaker or visually repetitive shots;
- present a short list of recommended images;
- explain why each image was picked or filtered;
- let you override the decisions;
- save the picks into a new local folder or download them together as a ZIP.

All image analysis happens locally in the browser. Imported files are held only for the current session.
To prevent browser crashes with large camera libraries, facial analysis runs on a bounded 512-pixel
working copy. Full-resolution images are released immediately after analysis and replaced by lightweight
previews. A single import is capped at 200 images; larger shoots can be processed in multiple batches.

The bundled face model and runtime run on the device. Use the local HTTP link rather than opening the
HTML file directly so the browser can load the WebAssembly model.

## Run

Serve the folder with a local web server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The face-analysis runtime is based on Google's MediaPipe Tasks Vision package and Face Landmarker model.

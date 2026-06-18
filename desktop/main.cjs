"use strict";

const { app, BrowserWindow, shell, session } = require("electron");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const HOST = "127.0.0.1";
const ROOT = path.resolve(__dirname, "..");
const ALLOWED_EXTERNAL_HOSTS = new Set(["github.com"]);
const MIME_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".webmanifest", "application/manifest+json; charset=utf-8"],
  [".wasm", "application/wasm"],
  [".task", "application/octet-stream"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".svg", "image/svg+xml"],
]);

let server;
let mainWindow;
const smokeTest = process.env.VC_SMOKE_TEST === "1";

function securityHeaders() {
  return {
    "Cache-Control": "no-store",
    "Content-Security-Policy":
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; connect-src 'self'; font-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'; worker-src 'self' blob:",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
  };
}

function resolveRequestPath(requestUrl) {
  const url = new URL(requestUrl, `http://${HOST}`);
  const decodedPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const relativePath = decodedPath.replace(/^[/\\]+/, "");
  const resolvedPath = path.resolve(ROOT, relativePath);
  const relativeToRoot = path.relative(ROOT, resolvedPath);
  if (relativeToRoot.startsWith("..") || path.isAbsolute(relativeToRoot)) return null;
  return resolvedPath;
}

function startLocalServer() {
  return new Promise((resolve, reject) => {
    server = http.createServer((request, response) => {
      if (request.method !== "GET" && request.method !== "HEAD") {
        response.writeHead(405, securityHeaders());
        response.end("Method not allowed");
        return;
      }

      let filePath;
      try {
        filePath = resolveRequestPath(request.url || "/");
      } catch {
        filePath = null;
      }

      if (!filePath) {
        response.writeHead(403, securityHeaders());
        response.end("Forbidden");
        return;
      }

      fs.stat(filePath, (statError, stats) => {
        if (statError || !stats.isFile()) {
          response.writeHead(404, securityHeaders());
          response.end("Not found");
          return;
        }

        const headers = {
          ...securityHeaders(),
          "Content-Type": MIME_TYPES.get(path.extname(filePath).toLowerCase()) || "application/octet-stream",
          "Content-Length": stats.size,
        };
        response.writeHead(200, headers);
        if (request.method === "HEAD") {
          response.end();
          return;
        }
        fs.createReadStream(filePath).pipe(response);
      });
    });

    server.on("error", reject);
    server.listen(0, HOST, () => {
      const address = server.address();
      resolve(`http://${HOST}:${address.port}`);
    });
  });
}

function isSafeExternalUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);
    return url.protocol === "https:" && ALLOWED_EXTERNAL_HOSTS.has(url.hostname);
  } catch {
    return false;
  }
}

async function createWindow(baseUrl) {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 980,
    minHeight: 680,
    show: false,
    backgroundColor: "#f7f7f2",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      spellcheck: false,
    },
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (isSafeExternalUrl(url)) shell.openExternal(url);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith(baseUrl)) event.preventDefault();
  });

  mainWindow.webContents.on("will-attach-webview", (event) => event.preventDefault());
  mainWindow.once("ready-to-show", () => {
    if (!smokeTest) mainWindow.show();
  });
  await mainWindow.loadURL(baseUrl);

  if (smokeTest) {
    const result = await mainWindow.webContents.executeJavaScript(`
      (async () => {
        const modelResponse = await fetch("./models/face_landmarker.task", { method: "HEAD" });
        const mediaPipe = await import("./vendor/mediapipe/vision_bundle.mjs");
        const canvas = document.createElement("canvas");
        canvas.width = 640;
        canvas.height = 480;
        const context = canvas.getContext("2d");
        const gradient = context.createLinearGradient(0, 0, 640, 480);
        gradient.addColorStop(0, "#d49a7c");
        gradient.addColorStop(1, "#365a4a");
        context.fillStyle = gradient;
        context.fillRect(0, 0, 640, 480);
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
        const file = new File([blob], "smoke-test.jpg", { type: "image/jpeg" });
        await window.processFiles([file]);
        return {
          title: document.title,
          modelStatus: modelResponse.status,
          hasFaceLandmarker: Boolean(mediaPipe.FaceLandmarker),
          hasFilesetResolver: Boolean(mediaPipe.FilesetResolver),
          nodeExposed: typeof globalThis.require !== "undefined" || typeof globalThis.process !== "undefined",
          importedCount: document.querySelector("#totalCount")?.textContent,
          renderedCards: document.querySelectorAll(".photo-card").length,
          resultsVisible: !document.querySelector("#resultsView")?.classList.contains("hidden")
        };
      })()
    `);
    console.log(`VC_SMOKE_RESULT=${JSON.stringify(result)}`);
    app.quit();
  }
}

app.whenReady().then(async () => {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false));
  session.defaultSession.setPermissionCheckHandler(() => false);

  const baseUrl = await startLocalServer();
  await createWindow(baseUrl);

  app.on("activate", async () => {
    if (BrowserWindow.getAllWindows().length === 0) await createWindow(baseUrl);
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("before-quit", () => {
  if (server) server.close();
});

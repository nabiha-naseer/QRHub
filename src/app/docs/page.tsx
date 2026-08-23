"use client";

import { useEffect, useState } from "react";

const SWAGGER_UI_VERSION = "5.17.14";
const SWAGGER_UI_CDN = `https://cdn.jsdelivr.net/npm/swagger-ui-dist@${SWAGGER_UI_VERSION}`;

function buildSwaggerHtml(specUrl: string) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QRHub API Documentation</title>
    <link rel="stylesheet" href="${SWAGGER_UI_CDN}/swagger-ui.css" />
    <style>
      html,
      body {
        margin: 0;
        padding: 0;
        background: #fafafa;
      }
      .swagger-ui .topbar {
        background-color: #1b1b1b;
      }
    </style>
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="${SWAGGER_UI_CDN}/swagger-ui-bundle.js"></script>
    <script src="${SWAGGER_UI_CDN}/swagger-ui-standalone-preset.js"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: ${JSON.stringify(specUrl)},
        dom_id: "#swagger-ui",
        deepLinking: true,
        persistAuthorization: true,
        displayRequestDuration: true,
        tryItOutEnabled: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        plugins: [
          SwaggerUIBundle.plugins.DownloadUrl
        ],
        layout: "StandaloneLayout"
      });
    </script>
  </body>
</html>`;
}

export default function ApiDocsPage() {
  const [srcDoc, setSrcDoc] = useState("");

  useEffect(() => {
    const specUrl = `${window.location.origin}/api/docs`;
    setSrcDoc(buildSwaggerHtml(specUrl));
  }, []);

  if (!srcDoc) {
    return (
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fafafa",
          color: "#334155",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        Loading API documentation…
      </main>
    );
  }

  return (
    <iframe
      title="QRHub API Documentation"
      srcDoc={srcDoc}
      style={{
        width: "100%",
        height: "100vh",
        border: "none",
        display: "block",
        background: "#fafafa",
      }}
    />
  );
}

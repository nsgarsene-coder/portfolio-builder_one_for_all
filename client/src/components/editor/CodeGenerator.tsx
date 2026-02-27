import type { CanvasData, CanvasElement } from "@shared/types";

function cssObjectToString(styles: Record<string, string>, indent = 2): string {
  const indentStr = " ".repeat(indent);
  return Object.entries(styles)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      return `${indentStr}${cssKey}: ${value};`;
    })
    .join("\n");
}

function elementToCSS(el: CanvasElement): string {
  const baseStyles: Record<string, string> = {
    position: "absolute",
    left: `${Math.round(el.x)}px`,
    top: `${Math.round(el.y)}px`,
    width: `${Math.round(el.width)}px`,
    height: `${Math.round(el.height)}px`,
  };

  if (el.rotation) baseStyles.transform = `rotate(${el.rotation}deg)`;
  if (el.opacity < 1) baseStyles.opacity = String(el.opacity);

  const allStyles = { ...baseStyles, ...el.styles };
  return cssObjectToString(allStyles, 4);
}

function elementToHTML(el: CanvasElement): string {
  const className = `el-${el.id}`;

  switch (el.type) {
    case "text": {
      const tag = (el.props.tag as string) || "p";
      return `  <${tag} class="${className}">${el.props.content || ""}</${tag}>`;
    }
    case "image":
      return `  <img class="${className}" src="${el.props.src || ""}" alt="${el.props.alt || ""}" />`;
    case "video":
      return `  <video class="${className}" src="${el.props.src || ""}" controls></video>`;
    case "audio":
      return `  <audio class="${className}" src="${el.props.src || ""}" controls></audio>`;
    case "shape":
      return `  <div class="${className}"></div>`;
    case "button":
      return `  <button class="${className}">${el.props.content || "Button"}</button>`;
    case "section":
      return `  <section class="${className}"><!-- ${el.props.label || "Section"} --></section>`;
    case "drawing":
      return `  <canvas class="${className}"></canvas>`;
    default:
      return `  <div class="${className}"></div>`;
  }
}

function elementToReact(el: CanvasElement): string {
  const styleName = `style${el.id.charAt(0).toUpperCase()}${el.id.slice(1)}`;

  switch (el.type) {
    case "text":
      return `      <p style={${styleName}}>${el.props.content || ""}</p>`;
    case "image":
      return `      <img style={${styleName}} src="${el.props.src || ""}" alt="${el.props.alt || ""}" />`;
    case "video":
      return `      <video style={${styleName}} src="${el.props.src || ""}" controls />`;
    case "audio":
      return `      <audio style={${styleName}} src="${el.props.src || ""}" controls />`;
    case "shape":
      return `      <div style={${styleName}} />`;
    case "button":
      return `      <button style={${styleName}}>${el.props.content || "Button"}</button>`;
    case "section":
      return `      <section style={${styleName}}>{/* ${el.props.label || "Section"} */}</section>`;
    default:
      return `      <div style={${styleName}} />`;
  }
}

export function generateHTML(canvasData: CanvasData): string {
  const sorted = [...canvasData.elements]
    .filter((el) => el.visible)
    .sort((a, b) => a.zIndex - b.zIndex);

  const htmlElements = sorted.map(elementToHTML).join("\n");
  const cssElements = sorted
    .map((el) => `.el-${el.id} {\n${elementToCSS(el)}\n  }`)
    .join("\n\n  ");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mon Portfolio</title>
  <style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: '${canvasData.settings.fontFamily}', sans-serif;
    background-color: ${canvasData.settings.backgroundColor};
  }

  .portfolio-container {
    position: relative;
    width: ${canvasData.settings.width}px;
    min-height: ${canvasData.settings.height}px;
    margin: 0 auto;
  }

  ${cssElements}
  </style>
</head>
<body>
<div class="portfolio-container">
${htmlElements}
</div>
</body>
</html>`;
}

export function generateCSS(canvasData: CanvasData): string {
  const sorted = [...canvasData.elements]
    .filter((el) => el.visible)
    .sort((a, b) => a.zIndex - b.zIndex);

  const reset = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: '${canvasData.settings.fontFamily}', sans-serif;
  background-color: ${canvasData.settings.backgroundColor};
}

.portfolio-container {
  position: relative;
  width: ${canvasData.settings.width}px;
  min-height: ${canvasData.settings.height}px;
  margin: 0 auto;
}`;

  const elements = sorted
    .map((el) => `.el-${el.id} {\n${elementToCSS(el)}\n}`)
    .join("\n\n");

  return `${reset}\n\n${elements}`;
}

export function generateReact(canvasData: CanvasData): string {
  const sorted = [...canvasData.elements]
    .filter((el) => el.visible)
    .sort((a, b) => a.zIndex - b.zIndex);

  const styleObjects = sorted
    .map((el) => {
      const styleName = `style${el.id.charAt(0).toUpperCase()}${el.id.slice(1)}`;
      const allStyles: Record<string, string> = {
        position: "absolute",
        left: `${Math.round(el.x)}px`,
        top: `${Math.round(el.y)}px`,
        width: `${Math.round(el.width)}px`,
        height: `${Math.round(el.height)}px`,
        ...el.styles,
      };
      if (el.rotation) allStyles.transform = `rotate(${el.rotation}deg)`;
      if (el.opacity < 1) allStyles.opacity = String(el.opacity);

      const entries = Object.entries(allStyles)
        .filter(([, v]) => v !== undefined && v !== "")
        .map(([k, v]) => `    ${k}: "${v}"`)
        .join(",\n");

      return `  const ${styleName} = {\n${entries}\n  };`;
    })
    .join("\n\n");

  const jsxElements = sorted.map(elementToReact).join("\n");

  return `import React from "react";

export default function Portfolio() {
${styleObjects}

  const containerStyle = {
    position: "relative" as const,
    width: "${canvasData.settings.width}px",
    minHeight: "${canvasData.settings.height}px",
    margin: "0 auto",
    backgroundColor: "${canvasData.settings.backgroundColor}",
    fontFamily: "'${canvasData.settings.fontFamily}', sans-serif",
  };

  return (
    <div style={containerStyle}>
${jsxElements}
    </div>
  );
}`;
}

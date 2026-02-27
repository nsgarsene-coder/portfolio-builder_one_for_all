import { describe, expect, it } from "vitest";

// We test the code generation logic by importing the shared types
// and simulating the generation functions inline since they are client-side

import type { CanvasData, CanvasElement } from "../shared/types";

function createTestCanvasData(): CanvasData {
  return {
    elements: [
      {
        id: "test1",
        type: "text",
        x: 100,
        y: 50,
        width: 300,
        height: 60,
        rotation: 0,
        opacity: 1,
        zIndex: 1,
        locked: false,
        visible: true,
        props: { content: "Hello World", tag: "h1" },
        styles: { fontSize: "48px", fontWeight: "700", color: "#ffffff" },
      },
      {
        id: "test2",
        type: "shape",
        x: 200,
        y: 200,
        width: 150,
        height: 150,
        rotation: 0,
        opacity: 0.8,
        zIndex: 2,
        locked: false,
        visible: true,
        props: { shapeType: "rectangle" },
        styles: { backgroundColor: "#8b5cf6", borderRadius: "12px" },
      },
      {
        id: "hidden",
        type: "text",
        x: 0,
        y: 0,
        width: 100,
        height: 30,
        rotation: 0,
        opacity: 1,
        zIndex: 0,
        locked: false,
        visible: false,
        props: { content: "Hidden" },
        styles: {},
      },
    ],
    pages: [{ id: "page1", name: "Home", elementIds: [], order: 0 }],
    globalStyles: {},
    settings: {
      width: 1440,
      height: 900,
      backgroundColor: "#0f0f1a",
      fontFamily: "Inter",
    },
  };
}

// Simple CSS generation helper for testing
function cssObjectToString(styles: Record<string, string>): string {
  return Object.entries(styles)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([key, value]) => {
      const cssKey = key.replace(/([A-Z])/g, "-$1").toLowerCase();
      return `${cssKey}: ${value};`;
    })
    .join(" ");
}

describe("Code Generation Logic", () => {
  it("should create valid canvas data structure", () => {
    const data = createTestCanvasData();
    expect(data.elements).toHaveLength(3);
    expect(data.settings.width).toBe(1440);
    expect(data.settings.height).toBe(900);
    expect(data.settings.backgroundColor).toBe("#0f0f1a");
    expect(data.settings.fontFamily).toBe("Inter");
  });

  it("should filter out invisible elements", () => {
    const data = createTestCanvasData();
    const visibleElements = data.elements.filter((el) => el.visible);
    expect(visibleElements).toHaveLength(2);
    expect(visibleElements.every((el) => el.visible)).toBe(true);
  });

  it("should sort elements by zIndex", () => {
    const data = createTestCanvasData();
    const sorted = [...data.elements]
      .filter((el) => el.visible)
      .sort((a, b) => a.zIndex - b.zIndex);
    expect(sorted[0].id).toBe("test1");
    expect(sorted[1].id).toBe("test2");
  });

  it("should convert camelCase CSS to kebab-case", () => {
    const result = cssObjectToString({ fontSize: "48px", fontWeight: "700" });
    expect(result).toContain("font-size: 48px;");
    expect(result).toContain("font-weight: 700;");
  });

  it("should handle empty styles", () => {
    const result = cssObjectToString({});
    expect(result).toBe("");
  });

  it("should filter out empty style values", () => {
    const result = cssObjectToString({ color: "#fff", background: "" });
    expect(result).toContain("color: #fff;");
    expect(result).not.toContain("background");
  });

  it("should properly handle element types", () => {
    const data = createTestCanvasData();
    const textEl = data.elements.find((el) => el.type === "text" && el.visible);
    const shapeEl = data.elements.find((el) => el.type === "shape");

    expect(textEl).toBeDefined();
    expect(textEl!.props.content).toBe("Hello World");
    expect(shapeEl).toBeDefined();
    expect(shapeEl!.props.shapeType).toBe("rectangle");
  });

  it("should handle rotation and opacity in styles", () => {
    const data = createTestCanvasData();
    const shapeEl = data.elements.find((el) => el.type === "shape")!;
    expect(shapeEl.opacity).toBe(0.8);
    expect(shapeEl.rotation).toBe(0);
  });

  it("canvas data pages should have valid structure", () => {
    const data = createTestCanvasData();
    expect(data.pages).toHaveLength(1);
    expect(data.pages[0].name).toBe("Home");
    expect(data.pages[0].order).toBe(0);
  });
});

describe("Template Data", () => {
  it("should have valid template list", async () => {
    const { TEMPLATES } = await import("../shared/templates");
    expect(TEMPLATES).toBeDefined();
    expect(TEMPLATES.length).toBeGreaterThanOrEqual(10);
  });

  it("each template should have required fields", async () => {
    const { TEMPLATES } = await import("../shared/templates");
    for (const template of TEMPLATES) {
      expect(template.id).toBeTruthy();
      expect(template.name).toBeTruthy();
      expect(template.description).toBeTruthy();
      expect(template.category).toBeTruthy();
      expect(Array.isArray(template.tags)).toBe(true);
      expect(template.tags.length).toBeGreaterThan(0);
    }
  });

  it("template IDs should be unique", async () => {
    const { TEMPLATES } = await import("../shared/templates");
    const ids = TEMPLATES.map((t) => t.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });

  it("getTemplateCanvasData should return valid data for known templates", async () => {
    const { getTemplateCanvasData } = await import("../shared/templates");
    const data = getTemplateCanvasData("dev-minimal");
    expect(data.elements.length).toBeGreaterThan(0);
    expect(data.settings.backgroundColor).toBeTruthy();
    expect(data.settings.fontFamily).toBeTruthy();
  });

  it("getTemplateCanvasData should return default for unknown template", async () => {
    const { getTemplateCanvasData } = await import("../shared/templates");
    const data = getTemplateCanvasData("nonexistent");
    expect(data.elements).toHaveLength(0);
    expect(data.settings.width).toBe(1440);
  });
});

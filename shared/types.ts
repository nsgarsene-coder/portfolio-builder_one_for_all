/**
 * Unified type exports
 * Import shared types from this single entry point.
 */

export type * from "../drizzle/schema";
export * from "./_core/errors";

// --- Canvas & Editor Types ---

export interface CanvasElement {
  id: string;
  type: "text" | "image" | "video" | "audio" | "shape" | "button" | "section" | "drawing";
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  locked: boolean;
  visible: boolean;
  props: Record<string, unknown>;
  styles: Record<string, string>;
  children?: string[];
  link?: {
    type: "internal" | "external" | "section";
    target: string;
  };
  animation?: {
    type: string;
    duration: number;
    delay: number;
    easing: string;
  };
}

export interface CanvasData {
  elements: CanvasElement[];
  pages: CanvasPage[];
  globalStyles: Record<string, string>;
  settings: {
    width: number;
    height: number;
    backgroundColor: string;
    fontFamily: string;
  };
}

export interface CanvasPage {
  id: string;
  name: string;
  elementIds: string[];
  order: number;
}

export interface TemplateInfo {
  id: string;
  name: string;
  description: string;
  category: string;
  thumbnail: string;
  tags: string[];
}

export type ShapeType = "rectangle" | "circle" | "triangle" | "star" | "hexagon" | "diamond" | "arrow" | "line";

export type ToolType =
  | "select"
  | "text"
  | "image"
  | "video"
  | "audio"
  | "shape"
  | "draw"
  | "button"
  | "section";

export interface ColorPalette {
  id: string;
  name: string;
  colors: string[];
}

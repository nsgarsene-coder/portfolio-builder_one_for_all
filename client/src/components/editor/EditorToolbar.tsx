import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import type { ToolType, CanvasElement } from "@shared/types";
import {
  MousePointer2,
  Type,
  Image,
  Video,
  Music,
  Square,
  Circle,
  Triangle,
  Star,
  Hexagon,
  Diamond,
  Minus,
  Pencil,
  RectangleHorizontal,
  LayoutTemplate,
} from "lucide-react";
import { useState } from "react";

interface EditorToolbarProps {
  activeTool: ToolType;
  onToolChange: (tool: ToolType) => void;
  onAddElement: (type: CanvasElement["type"], extraProps?: Partial<CanvasElement>) => void;
}

const TOOLS: { id: ToolType; icon: React.ComponentType<{ className?: string }>; label: string }[] = [
  { id: "select", icon: MousePointer2, label: "Selection (V)" },
  { id: "text", icon: Type, label: "Texte (T)" },
  { id: "image", icon: Image, label: "Image (I)" },
  { id: "video", icon: Video, label: "Video" },
  { id: "audio", icon: Music, label: "Audio" },
  { id: "shape", icon: Square, label: "Formes (S)" },
  { id: "draw", icon: Pencil, label: "Dessin (D)" },
  { id: "button", icon: RectangleHorizontal, label: "Bouton (B)" },
  { id: "section", icon: LayoutTemplate, label: "Section" },
];

const SHAPES = [
  { type: "rectangle" as const, icon: Square, label: "Rectangle" },
  { type: "circle" as const, icon: Circle, label: "Cercle" },
  { type: "triangle" as const, icon: Triangle, label: "Triangle" },
  { type: "star" as const, icon: Star, label: "Etoile" },
  { type: "hexagon" as const, icon: Hexagon, label: "Hexagone" },
  { type: "diamond" as const, icon: Diamond, label: "Losange" },
  { type: "line" as const, icon: Minus, label: "Ligne" },
];

export default function EditorToolbar({ activeTool, onToolChange, onAddElement }: EditorToolbarProps) {
  const [showShapes, setShowShapes] = useState(false);

  const handleToolClick = (toolId: ToolType) => {
    if (toolId === "shape") {
      setShowShapes(!showShapes);
      onToolChange(toolId);
    } else if (toolId === "text") {
      onToolChange("select");
      onAddElement("text");
    } else if (toolId === "image") {
      onToolChange("select");
      onAddElement("image");
    } else if (toolId === "video") {
      onToolChange("select");
      onAddElement("video");
    } else if (toolId === "audio") {
      onToolChange("select");
      onAddElement("audio");
    } else if (toolId === "button") {
      onToolChange("select");
      onAddElement("button");
    } else if (toolId === "section") {
      onToolChange("select");
      onAddElement("section");
    } else if (toolId === "draw") {
      onToolChange("draw");
      onAddElement("drawing");
    } else {
      setShowShapes(false);
      onToolChange(toolId);
    }
  };

  const handleShapeClick = (shapeType: string) => {
    const shapeStyles: Record<string, Record<string, string>> = {
      rectangle: { backgroundColor: "#8b5cf6", borderRadius: "0px" },
      circle: { backgroundColor: "#8b5cf6", borderRadius: "50%" },
      triangle: { backgroundColor: "#8b5cf6", clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" },
      star: { backgroundColor: "#8b5cf6", clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" },
      hexagon: { backgroundColor: "#8b5cf6", clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)" },
      diamond: { backgroundColor: "#8b5cf6", clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" },
      line: { backgroundColor: "#8b5cf6", height: "4px" },
    };

    onAddElement("shape", {
      props: { shapeType },
      styles: shapeStyles[shapeType] || { backgroundColor: "#8b5cf6" },
      width: shapeType === "line" ? 300 : 200,
      height: shapeType === "line" ? 4 : 200,
    });
    setShowShapes(false);
    onToolChange("select");
  };

  return (
    <div className="w-14 border-r border-border/50 bg-card/30 flex flex-col items-center py-3 gap-1 shrink-0 relative">
      {TOOLS.map((tool) => (
        <Tooltip key={tool.id}>
          <TooltipTrigger asChild>
            <button
              onClick={() => handleToolClick(tool.id)}
              className={`h-10 w-10 rounded-lg flex items-center justify-center transition-colors ${
                activeTool === tool.id
                  ? "bg-primary/20 text-primary"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              }`}
            >
              <tool.icon className="h-4.5 w-4.5" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="right" className="text-xs">
            {tool.label}
          </TooltipContent>
        </Tooltip>
      ))}

      {/* Shapes Panel */}
      {showShapes && (
        <div className="absolute left-16 top-[180px] z-50 bg-card border border-border rounded-xl p-3 shadow-xl w-48">
          <p className="text-xs font-medium text-muted-foreground mb-2 px-1">Formes</p>
          <div className="grid grid-cols-3 gap-1.5">
            {SHAPES.map((shape) => (
              <button
                key={shape.type}
                onClick={() => handleShapeClick(shape.type)}
                className="h-12 rounded-lg flex flex-col items-center justify-center gap-1 hover:bg-accent/50 transition-colors"
                title={shape.label}
              >
                <shape.icon className="h-5 w-5 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">{shape.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

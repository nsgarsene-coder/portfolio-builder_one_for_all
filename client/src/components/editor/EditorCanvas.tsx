import type { CanvasData, CanvasElement, ToolType } from "@shared/types";
import { useRef, useState, useCallback } from "react";

interface EditorCanvasProps {
  canvasData: CanvasData;
  selectedIds: string[];
  onSelect: (ids: string[]) => void;
  onUpdateElement: (id: string, updates: Partial<CanvasElement>) => void;
  zoom: number;
  activeTool: ToolType;
  onAddElement: (type: CanvasElement["type"], extraProps?: Partial<CanvasElement>) => void;
}

export default function EditorCanvas({
  canvasData,
  selectedIds,
  onSelect,
  onUpdateElement,
  zoom,
  activeTool,
  onAddElement,
}: EditorCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<{
    elementId: string;
    startX: number;
    startY: number;
    elementStartX: number;
    elementStartY: number;
  } | null>(null);
  const [resizeState, setResizeState] = useState<{
    elementId: string;
    handle: string;
    startX: number;
    startY: number;
    elementStartW: number;
    elementStartH: number;
    elementStartX: number;
    elementStartY: number;
  } | null>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, element: CanvasElement) => {
      if (element.locked || activeTool !== "select") return;
      e.stopPropagation();
      onSelect([element.id]);
      setDragState({
        elementId: element.id,
        startX: e.clientX,
        startY: e.clientY,
        elementStartX: element.x,
        elementStartY: element.y,
      });
    },
    [activeTool, onSelect]
  );

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent, element: CanvasElement, handle: string) => {
      e.stopPropagation();
      e.preventDefault();
      setResizeState({
        elementId: element.id,
        handle,
        startX: e.clientX,
        startY: e.clientY,
        elementStartW: element.width,
        elementStartH: element.height,
        elementStartX: element.x,
        elementStartY: element.y,
      });
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (dragState) {
        const dx = (e.clientX - dragState.startX) / zoom;
        const dy = (e.clientY - dragState.startY) / zoom;
        onUpdateElement(dragState.elementId, {
          x: dragState.elementStartX + dx,
          y: dragState.elementStartY + dy,
        });
      }
      if (resizeState) {
        const dx = (e.clientX - resizeState.startX) / zoom;
        const dy = (e.clientY - resizeState.startY) / zoom;
        const handle = resizeState.handle;
        let newW = resizeState.elementStartW;
        let newH = resizeState.elementStartH;
        let newX = resizeState.elementStartX;
        let newY = resizeState.elementStartY;

        if (handle.includes("e")) newW = Math.max(20, resizeState.elementStartW + dx);
        if (handle.includes("w")) {
          newW = Math.max(20, resizeState.elementStartW - dx);
          newX = resizeState.elementStartX + dx;
        }
        if (handle.includes("s")) newH = Math.max(20, resizeState.elementStartH + dy);
        if (handle.includes("n")) {
          newH = Math.max(20, resizeState.elementStartH - dy);
          newY = resizeState.elementStartY + dy;
        }

        onUpdateElement(resizeState.elementId, {
          width: newW,
          height: newH,
          x: newX,
          y: newY,
        });
      }
    },
    [dragState, resizeState, zoom, onUpdateElement]
  );

  const handleMouseUp = useCallback(() => {
    setDragState(null);
    setResizeState(null);
  }, []);

  const renderElement = (element: CanvasElement) => {
    const isSelected = selectedIds.includes(element.id);
    if (!element.visible) return null;

    const style: React.CSSProperties = {
      position: "absolute",
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
      opacity: element.opacity,
      zIndex: element.zIndex,
      cursor: activeTool === "select" && !element.locked ? "move" : "default",
      ...Object.fromEntries(
        Object.entries(element.styles).filter(([k]) => !["display", "alignItems", "justifyContent", "flexDirection"].includes(k) || element.type === "button" || element.type === "section")
      ),
    };

    let content: React.ReactNode = null;

    switch (element.type) {
      case "text": {
        const tagName = (element.props.tag as string) || "p";
        content = (
          <div
            style={{
              width: "100%",
              height: "100%",
              margin: 0,
              padding: "4px",
              ...element.styles,
              position: "relative",
            }}
            contentEditable={isSelected && activeTool === "select"}
            suppressContentEditableWarning
            onBlur={(e: React.FocusEvent<HTMLDivElement>) => {
              onUpdateElement(element.id, {
                props: { ...element.props, content: (e.target as HTMLElement).innerText },
              });
            }}
          >
            {element.props.content as string}
          </div>
        );
        break;
      }
      case "image":
        content = element.props.src ? (
          <img
            src={element.props.src as string}
            alt={element.props.alt as string || ""}
            style={{ width: "100%", height: "100%", objectFit: (element.styles.objectFit as any) || "cover", borderRadius: element.styles.borderRadius }}
            draggable={false}
          />
        ) : (
          <div className="w-full h-full bg-muted/20 border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center">
            <span className="text-xs text-muted-foreground">Image</span>
          </div>
        );
        break;
      case "video":
        content = element.props.src ? (
          <video
            src={element.props.src as string}
            style={{ width: "100%", height: "100%", borderRadius: element.styles.borderRadius }}
            controls
          />
        ) : (
          <div className="w-full h-full bg-muted/20 border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center">
            <span className="text-xs text-muted-foreground">Video</span>
          </div>
        );
        break;
      case "audio":
        content = element.props.src ? (
          <audio src={element.props.src as string} controls style={{ width: "100%" }} />
        ) : (
          <div className="w-full h-full bg-muted/20 border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center">
            <span className="text-xs text-muted-foreground">Audio</span>
          </div>
        );
        break;
      case "shape":
        content = <div style={{ width: "100%", height: "100%", ...element.styles }} />;
        // Override the parent styles for shape to avoid double-applying
        style.backgroundColor = undefined;
        style.borderRadius = undefined;
        style.clipPath = undefined;
        style.border = undefined;
        break;
      case "button":
        content = (
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              ...element.styles,
            }}
          >
            {element.props.content as string}
          </div>
        );
        // Reset parent styles for button
        style.backgroundColor = undefined;
        style.borderRadius = undefined;
        style.color = undefined;
        break;
      case "section":
        content = (
          <div
            style={{
              width: "100%",
              height: "100%",
              ...element.styles,
              position: "relative",
            }}
          >
            <span className="absolute top-2 left-3 text-[10px] text-white/30 uppercase tracking-wider">
              {element.props.label as string || "Section"}
            </span>
          </div>
        );
        style.backgroundColor = undefined;
        break;
      case "drawing":
        content = (
          <div className="w-full h-full bg-transparent border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center">
            <span className="text-xs text-muted-foreground">Zone de dessin</span>
          </div>
        );
        break;
    }

    return (
      <div
        key={element.id}
        style={style}
        onMouseDown={(e) => handleMouseDown(e, element)}
        className={`group ${isSelected ? "ring-2 ring-primary ring-offset-1 ring-offset-transparent" : ""}`}
      >
        {content}
        {isSelected && activeTool === "select" && !element.locked && (
          <>
            {["nw", "ne", "sw", "se", "n", "s", "e", "w"].map((handle) => {
              const pos: Record<string, React.CSSProperties> = {
                nw: { top: -4, left: -4, cursor: "nw-resize" },
                ne: { top: -4, right: -4, cursor: "ne-resize" },
                sw: { bottom: -4, left: -4, cursor: "sw-resize" },
                se: { bottom: -4, right: -4, cursor: "se-resize" },
                n: { top: -4, left: "50%", transform: "translateX(-50%)", cursor: "n-resize" },
                s: { bottom: -4, left: "50%", transform: "translateX(-50%)", cursor: "s-resize" },
                e: { right: -4, top: "50%", transform: "translateY(-50%)", cursor: "e-resize" },
                w: { left: -4, top: "50%", transform: "translateY(-50%)", cursor: "w-resize" },
              };
              return (
                <div
                  key={handle}
                  className="absolute h-2.5 w-2.5 rounded-sm bg-primary border border-primary-foreground"
                  style={{ ...pos[handle], zIndex: 9999 }}
                  onMouseDown={(e) => handleResizeMouseDown(e, element, handle)}
                />
              );
            })}
          </>
        )}
      </div>
    );
  };

  const sortedElements = [...canvasData.elements].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div
      className="w-full h-full flex items-center justify-center p-8"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        ref={canvasRef}
        className="relative shadow-2xl shadow-black/50"
        style={{
          width: canvasData.settings.width,
          height: canvasData.settings.height,
          backgroundColor: canvasData.settings.backgroundColor,
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
          fontFamily: canvasData.settings.fontFamily,
          overflow: "hidden",
        }}
      >
        {sortedElements.map(renderElement)}
      </div>
    </div>
  );
}

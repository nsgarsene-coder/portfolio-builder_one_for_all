import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import type { CanvasData, CanvasElement } from "@shared/types";

interface EditorPreviewProps {
  canvasData: CanvasData;
  onClose: () => void;
}

export default function EditorPreview({ canvasData, onClose }: EditorPreviewProps) {
  const sortedElements = [...canvasData.elements]
    .filter((el) => el.visible)
    .sort((a, b) => a.zIndex - b.zIndex);

  const renderElement = (element: CanvasElement) => {
    const style: React.CSSProperties = {
      position: "absolute",
      left: element.x,
      top: element.y,
      width: element.width,
      height: element.height,
      transform: element.rotation ? `rotate(${element.rotation}deg)` : undefined,
      opacity: element.opacity,
      zIndex: element.zIndex,
    };

    let content: React.ReactNode = null;

    switch (element.type) {
      case "text": {
        content = (
          <p style={{ width: "100%", height: "100%", margin: 0, padding: "4px", ...element.styles }}>
            {element.props.content as string}
          </p>
        );
        break;
      }
      case "image":
        content = element.props.src ? (
          <img
            src={element.props.src as string}
            alt={(element.props.alt as string) || ""}
            style={{ width: "100%", height: "100%", objectFit: (element.styles.objectFit as any) || "cover", borderRadius: element.styles.borderRadius }}
          />
        ) : null;
        break;
      case "video":
        content = element.props.src ? (
          <video src={element.props.src as string} controls style={{ width: "100%", height: "100%", borderRadius: element.styles.borderRadius }} />
        ) : null;
        break;
      case "audio":
        content = element.props.src ? (
          <audio src={element.props.src as string} controls style={{ width: "100%" }} />
        ) : null;
        break;
      case "shape":
        content = <div style={{ width: "100%", height: "100%", ...element.styles }} />;
        break;
      case "button":
        content = (
          <div
            style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", ...element.styles }}
            onClick={() => {
              if (element.link?.type === "external" && element.link.target) {
                window.open(element.link.target, "_blank");
              }
            }}
          >
            {element.props.content as string}
          </div>
        );
        break;
      case "section":
        content = <div style={{ width: "100%", height: "100%", ...element.styles }} />;
        break;
      default:
        content = null;
    }

    return (
      <div key={element.id} style={style}>
        {content}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col">
      <div className="h-12 bg-card/90 backdrop-blur-sm border-b border-border/50 flex items-center justify-between px-4 shrink-0">
        <span className="text-sm font-medium">Apercu du portfolio</span>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="h-4 w-4 mr-1" />
          Fermer
        </Button>
      </div>
      <div className="flex-1 overflow-auto flex items-start justify-center p-4 bg-[#0a0a0a]">
        <div
          className="relative"
          style={{
            width: canvasData.settings.width,
            minHeight: canvasData.settings.height,
            backgroundColor: canvasData.settings.backgroundColor,
            fontFamily: canvasData.settings.fontFamily,
          }}
        >
          {sortedElements.map(renderElement)}
        </div>
      </div>
    </div>
  );
}

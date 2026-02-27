import {
  Type,
  Image,
  Square,
  RectangleHorizontal,
  LayoutTemplate,
  Video,
  Music,
  Copy,
  Trash2,
  Clipboard,
} from "lucide-react";

interface EditorContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onAddText: () => void;
  onAddImage: () => void;
  onAddShape: () => void;
  onAddButton: () => void;
  onAddSection: () => void;
  onAddVideo: () => void;
  onAddAudio: () => void;
  onPaste: () => void;
  hasSelection: boolean;
  onDelete: () => void;
  onDuplicate: () => void;
}

export default function EditorContextMenu({
  x,
  y,
  onClose,
  onAddText,
  onAddImage,
  onAddShape,
  onAddButton,
  onAddSection,
  onAddVideo,
  onAddAudio,
  onPaste,
  hasSelection,
  onDelete,
  onDuplicate,
}: EditorContextMenuProps) {
  const items = [
    { icon: Type, label: "Ajouter du texte", action: onAddText, separator: false },
    { icon: Image, label: "Ajouter une image", action: onAddImage, separator: false },
    { icon: Video, label: "Ajouter une video", action: onAddVideo, separator: false },
    { icon: Music, label: "Ajouter un audio", action: onAddAudio, separator: false },
    { icon: Square, label: "Ajouter une forme", action: onAddShape, separator: false },
    { icon: RectangleHorizontal, label: "Ajouter un bouton", action: onAddButton, separator: false },
    { icon: LayoutTemplate, label: "Ajouter une section", action: onAddSection, separator: true },
    ...(hasSelection
      ? [
          { icon: Copy, label: "Dupliquer", action: onDuplicate, separator: false },
          { icon: Trash2, label: "Supprimer", action: onDelete, separator: false, destructive: true },
        ]
      : []),
  ];

  return (
    <>
      <div className="fixed inset-0 z-[998]" onClick={onClose} />
      <div
        className="fixed z-[999] bg-card border border-border rounded-xl shadow-xl py-1.5 min-w-[220px] animate-in fade-in zoom-in-95 duration-100"
        style={{ left: x, top: y }}
      >
        {items.map((item, i) => (
          <div key={i}>
            <button
              onClick={item.action}
              className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors hover:bg-accent/50 ${
                (item as any).destructive ? "text-destructive hover:text-destructive" : "text-foreground"
              }`}
            >
              <item.icon className="h-4 w-4 text-muted-foreground" />
              {item.label}
            </button>
            {item.separator && <div className="my-1 h-px bg-border mx-2" />}
          </div>
        ))}
      </div>
    </>
  );
}

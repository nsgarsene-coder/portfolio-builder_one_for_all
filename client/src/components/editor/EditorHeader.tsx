import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  ArrowLeft,
  Undo2,
  Redo2,
  Eye,
  Save,
  ZoomIn,
  ZoomOut,
  Layers,
  Code2,
} from "lucide-react";

interface EditorHeaderProps {
  projectName: string;
  isDirty: boolean;
  isSaving: boolean;
  onBack: () => void;
  onPreview: () => void;
  onShowCode: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  zoom: number;
  onZoomChange: (zoom: number) => void;
}

export default function EditorHeader({
  projectName,
  isDirty,
  isSaving,
  onBack,
  onPreview,
  onShowCode,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  zoom,
  onZoomChange,
}: EditorHeaderProps) {
  return (
    <header className="h-12 border-b border-border/50 bg-card/80 backdrop-blur-sm flex items-center justify-between px-3 shrink-0">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="h-8 px-2" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="h-6 w-6 rounded bg-primary flex items-center justify-center">
          <Layers className="h-3 w-3 text-primary-foreground" />
        </div>
        <span className="text-sm font-medium truncate max-w-[200px]">{projectName}</span>
        {isDirty && <span className="text-xs text-muted-foreground">(non sauvegarde)</span>}
        {isSaving && (
          <span className="text-xs text-primary flex items-center gap-1">
            <Save className="h-3 w-3 animate-pulse" />
            Sauvegarde...
          </span>
        )}
      </div>

      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onUndo} disabled={!canUndo} title="Annuler (Ctrl+Z)">
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onRedo} disabled={!canRedo} title="Retablir (Ctrl+Shift+Z)">
          <Redo2 className="h-4 w-4" />
        </Button>
        <div className="mx-2 h-5 w-px bg-border" />
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => onZoomChange(Math.max(0.25, zoom - 0.1))}>
          <ZoomOut className="h-4 w-4" />
        </Button>
        <span className="text-xs text-muted-foreground w-12 text-center">{Math.round(zoom * 100)}%</span>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => onZoomChange(Math.min(3, zoom + 0.1))}>
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="h-8" onClick={onShowCode}>
          <Code2 className="mr-1 h-4 w-4" />
          Code
        </Button>
        <Button variant="outline" size="sm" className="h-8" onClick={onPreview}>
          <Eye className="mr-1 h-4 w-4" />
          Apercu
        </Button>
      </div>
    </header>
  );
}

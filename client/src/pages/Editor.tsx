import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { useLocation, useParams } from "wouter";
import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { toast } from "sonner";
import type { CanvasElement, CanvasData, ToolType, ShapeType } from "@shared/types";
import { getTemplateCanvasData } from "@shared/templates";
import { nanoid } from "nanoid";
import EditorToolbar from "@/components/editor/EditorToolbar";
import EditorCanvas from "@/components/editor/EditorCanvas";
import EditorContextMenu from "@/components/editor/EditorContextMenu";
import EditorProperties from "@/components/editor/EditorProperties";
import EditorHeader from "@/components/editor/EditorHeader";
import EditorPreview from "@/components/editor/EditorPreview";
import EditorCodePanel from "@/components/editor/EditorCodePanel";

const DEFAULT_CANVAS: CanvasData = {
  elements: [],
  pages: [{ id: "page-1", name: "Home", elementIds: [], order: 0 }],
  globalStyles: {},
  settings: { width: 1440, height: 900, backgroundColor: "#0f0f1a", fontFamily: "Inter" },
};

export default function Editor() {
  const { id } = useParams<{ id: string }>();
  const projectId = parseInt(id || "0", 10);
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();

  const [canvasData, setCanvasData] = useState<CanvasData>(DEFAULT_CANVAS);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeTool, setActiveTool] = useState<ToolType>("select");
  const [zoom, setZoom] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const [showCodePanel, setShowCodePanel] = useState(false);
  const [history, setHistory] = useState<CanvasData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const projectQuery = trpc.project.getById.useQuery(
    { id: projectId },
    { enabled: isAuthenticated && projectId > 0 }
  );
  const updateMutation = trpc.project.update.useMutation();

  // Load project data
  useEffect(() => {
    if (projectQuery.data) {
      const data = projectQuery.data.canvasData as CanvasData | null;
      if (data && data.elements) {
        setCanvasData(data);
        setHistory([data]);
        setHistoryIndex(0);
      } else if (projectQuery.data.templateId) {
        const templateData = getTemplateCanvasData(projectQuery.data.templateId);
        setCanvasData(templateData);
        setHistory([templateData]);
        setHistoryIndex(0);
      } else {
        setHistory([DEFAULT_CANVAS]);
        setHistoryIndex(0);
      }
    }
  }, [projectQuery.data]);

  // Auto-save
  useEffect(() => {
    if (!isDirty || !isAuthenticated) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      updateMutation.mutate(
        { id: projectId, canvasData },
        { onSuccess: () => setIsDirty(false) }
      );
    }, 2000);
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [canvasData, isDirty, projectId, isAuthenticated]);

  const pushHistory = useCallback((newData: CanvasData) => {
    setHistory((prev) => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced, newData];
    });
    setHistoryIndex((prev) => prev + 1);
  }, [historyIndex]);

  const updateCanvas = useCallback((newData: CanvasData) => {
    setCanvasData(newData);
    pushHistory(newData);
    setIsDirty(true);
  }, [pushHistory]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setCanvasData(history[newIndex]);
      setIsDirty(true);
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setCanvasData(history[newIndex]);
      setIsDirty(true);
    }
  }, [history, historyIndex]);

  const addElement = useCallback((type: CanvasElement["type"], extraProps?: Partial<CanvasElement>) => {
    const defaults: Record<string, Partial<CanvasElement>> = {
      text: { width: 300, height: 50, props: { content: "Votre texte ici", tag: "p" }, styles: { fontSize: "18px", color: "#ffffff", fontFamily: "Inter" } },
      image: { width: 400, height: 300, props: { src: "", alt: "Image" }, styles: { objectFit: "cover", borderRadius: "8px" } },
      video: { width: 560, height: 315, props: { src: "", autoplay: false }, styles: { borderRadius: "8px" } },
      audio: { width: 400, height: 60, props: { src: "" }, styles: {} },
      shape: { width: 200, height: 200, props: { shapeType: "rectangle" as ShapeType }, styles: { backgroundColor: "#8b5cf6", borderRadius: "0px" } },
      button: { width: 180, height: 48, props: { content: "Cliquez ici" }, styles: { backgroundColor: "#8b5cf6", color: "#ffffff", borderRadius: "8px", fontSize: "16px", fontWeight: "600", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center" } },
      section: { width: 1440, height: 400, props: { label: "Section" }, styles: { backgroundColor: "#1a1a2e" } },
      drawing: { width: 400, height: 300, props: { paths: [] }, styles: {} },
    };

    const base = defaults[type] || {};
    const newElement: CanvasElement = {
      id: nanoid(8),
      type,
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 200,
      width: 200,
      height: 200,
      rotation: 0,
      opacity: 1,
      zIndex: canvasData.elements.length,
      locked: false,
      visible: true,
      props: {},
      styles: {},
      ...base,
      ...extraProps,
    };

    const newData = { ...canvasData, elements: [...canvasData.elements, newElement] };
    updateCanvas(newData);
    setSelectedIds([newElement.id]);
    setActiveTool("select");
  }, [canvasData, updateCanvas]);

  const updateElement = useCallback((elementId: string, updates: Partial<CanvasElement>) => {
    const newElements = canvasData.elements.map((el) =>
      el.id === elementId ? { ...el, ...updates } : el
    );
    const newData = { ...canvasData, elements: newElements };
    updateCanvas(newData);
  }, [canvasData, updateCanvas]);

  const deleteSelected = useCallback(() => {
    if (selectedIds.length === 0) return;
    const newElements = canvasData.elements.filter((el) => !selectedIds.includes(el.id));
    const newData = { ...canvasData, elements: newElements };
    updateCanvas(newData);
    setSelectedIds([]);
  }, [canvasData, selectedIds, updateCanvas]);

  const duplicateSelected = useCallback(() => {
    if (selectedIds.length === 0) return;
    const toDuplicate = canvasData.elements.filter((el) => selectedIds.includes(el.id));
    const newElements = toDuplicate.map((el) => ({
      ...el,
      id: nanoid(8),
      x: el.x + 20,
      y: el.y + 20,
      zIndex: canvasData.elements.length + 1,
    }));
    const newData = { ...canvasData, elements: [...canvasData.elements, ...newElements] };
    updateCanvas(newData);
    setSelectedIds(newElements.map((el) => el.id));
  }, [canvasData, selectedIds, updateCanvas]);

  const selectedElement = useMemo(() => {
    if (selectedIds.length !== 1) return null;
    return canvasData.elements.find((el) => el.id === selectedIds[0]) || null;
  }, [canvasData.elements, selectedIds]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.metaKey || e.ctrlKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (selectedIds.length > 0) {
          e.preventDefault();
          deleteSelected();
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "d") {
        e.preventDefault();
        duplicateSelected();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo, deleteSelected, duplicateSelected, selectedIds]);

  if (authLoading) {
    return (
      <div className="h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="h-10 w-10 rounded-lg bg-primary/20" />
          <div className="h-4 w-32 rounded bg-muted" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    window.location.href = getLoginUrl();
    return null;
  }

  if (showPreview) {
    return (
      <EditorPreview
        canvasData={canvasData}
        onClose={() => setShowPreview(false)}
      />
    );
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <EditorHeader
        projectName={projectQuery.data?.name || "Sans titre"}
        isDirty={isDirty}
        isSaving={updateMutation.isPending}
        onBack={() => setLocation("/dashboard")}
        onPreview={() => setShowPreview(true)}
        onShowCode={() => setShowCodePanel(!showCodePanel)}
        onUndo={undo}
        onRedo={redo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history.length - 1}
        zoom={zoom}
        onZoomChange={setZoom}
      />

      <div className="flex-1 flex overflow-hidden">
        <EditorToolbar
          activeTool={activeTool}
          onToolChange={setActiveTool}
          onAddElement={addElement}
        />

        <div
          className="flex-1 relative overflow-auto bg-[#0a0a12]"
          onContextMenu={(e) => {
            e.preventDefault();
            setContextMenu({ x: e.clientX, y: e.clientY });
          }}
          onClick={() => {
            setContextMenu(null);
            if (activeTool === "select") setSelectedIds([]);
          }}
        >
          <EditorCanvas
            canvasData={canvasData}
            selectedIds={selectedIds}
            onSelect={setSelectedIds}
            onUpdateElement={updateElement}
            zoom={zoom}
            activeTool={activeTool}
            onAddElement={addElement}
          />

          {contextMenu && (
            <EditorContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              onClose={() => setContextMenu(null)}
              onAddText={() => { addElement("text"); setContextMenu(null); }}
              onAddImage={() => { addElement("image"); setContextMenu(null); }}
              onAddShape={() => { addElement("shape"); setContextMenu(null); }}
              onAddButton={() => { addElement("button"); setContextMenu(null); }}
              onAddSection={() => { addElement("section"); setContextMenu(null); }}
              onAddVideo={() => { addElement("video"); setContextMenu(null); }}
              onAddAudio={() => { addElement("audio"); setContextMenu(null); }}
              onPaste={() => { duplicateSelected(); setContextMenu(null); }}
              hasSelection={selectedIds.length > 0}
              onDelete={() => { deleteSelected(); setContextMenu(null); }}
              onDuplicate={() => { duplicateSelected(); setContextMenu(null); }}
            />
          )}
        </div>

        <EditorProperties
          element={selectedElement}
          onUpdate={(updates: Partial<CanvasElement>) => {
            if (selectedElement) updateElement(selectedElement.id, updates);
          }}
          canvasSettings={canvasData.settings}
          onUpdateSettings={(settings: Partial<CanvasData["settings"]>) => {
            updateCanvas({ ...canvasData, settings: { ...canvasData.settings, ...settings } });
          }}
        />
      </div>

      {showCodePanel && (
        <EditorCodePanel
          canvasData={canvasData}
          onClose={() => setShowCodePanel(false)}
        />
      )}
    </div>
  );
}

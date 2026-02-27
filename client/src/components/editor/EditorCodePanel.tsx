import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Download, Code2, X } from "lucide-react";
import { useState, useMemo } from "react";
import { toast } from "sonner";
import type { CanvasData } from "@shared/types";
import { generateHTML, generateCSS, generateReact } from "./CodeGenerator";

interface EditorCodePanelProps {
  canvasData: CanvasData;
  onClose: () => void;
}

export default function EditorCodePanel({ canvasData, onClose }: EditorCodePanelProps) {
  const [activeTab, setActiveTab] = useState("html");

  const htmlCode = useMemo(() => generateHTML(canvasData), [canvasData]);
  const cssCode = useMemo(() => generateCSS(canvasData), [canvasData]);
  const reactCode = useMemo(() => generateReact(canvasData), [canvasData]);

  const codeMap: Record<string, string> = {
    html: htmlCode,
    css: cssCode,
    react: reactCode,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeMap[activeTab] || "");
    toast.success("Code copie dans le presse-papier");
  };

  const handleDownload = () => {
    const extensions: Record<string, string> = { html: "html", css: "css", react: "tsx" };
    const filenames: Record<string, string> = { html: "portfolio.html", css: "portfolio.css", react: "Portfolio.tsx" };
    const blob = new Blob([codeMap[activeTab] || ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filenames[activeTab] || "code.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Fichier ${filenames[activeTab]} telecharge`);
  };

  const handleDownloadAll = () => {
    // Download all files as individual downloads
    const files = [
      { name: "portfolio.html", content: htmlCode },
      { name: "portfolio.css", content: cssCode },
      { name: "Portfolio.tsx", content: reactCode },
    ];
    files.forEach((file) => {
      const blob = new Blob([file.content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    });
    toast.success("Tous les fichiers ont ete telecharges");
  };

  return (
    <div className="fixed inset-y-0 right-0 w-[500px] z-50 bg-card border-l border-border shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
      <div className="h-12 border-b border-border/50 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">Code genere</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="h-8" onClick={handleCopy}>
            <Copy className="h-3.5 w-3.5 mr-1" />
            Copier
          </Button>
          <Button variant="ghost" size="sm" className="h-8" onClick={handleDownload}>
            <Download className="h-3.5 w-3.5 mr-1" />
            Fichier
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="px-4 pt-2 border-b border-border/50">
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="html" className="text-xs">HTML</TabsTrigger>
            <TabsTrigger value="css" className="text-xs">CSS</TabsTrigger>
            <TabsTrigger value="react" className="text-xs">React</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="html" className="flex-1 m-0">
          <CodeBlock code={htmlCode} />
        </TabsContent>
        <TabsContent value="css" className="flex-1 m-0">
          <CodeBlock code={cssCode} />
        </TabsContent>
        <TabsContent value="react" className="flex-1 m-0">
          <CodeBlock code={reactCode} />
        </TabsContent>
      </Tabs>

      <div className="border-t border-border/50 p-3 shrink-0">
        <Button className="w-full" size="sm" onClick={handleDownloadAll}>
          <Download className="h-4 w-4 mr-2" />
          Exporter tout le code
        </Button>
      </div>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <ScrollArea className="h-full">
      <pre className="p-4 text-xs leading-relaxed text-muted-foreground font-mono whitespace-pre-wrap break-all">
        <code>{code}</code>
      </pre>
    </ScrollArea>
  );
}

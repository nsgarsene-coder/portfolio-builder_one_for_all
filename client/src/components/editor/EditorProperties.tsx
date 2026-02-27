import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { CanvasElement, CanvasData } from "@shared/types";
import { Settings2, Palette, Move, Eye, Link2, Sparkles } from "lucide-react";
import { useState } from "react";

interface EditorPropertiesProps {
  element: CanvasElement | null;
  onUpdate: (updates: Partial<CanvasElement>) => void;
  canvasSettings: CanvasData["settings"];
  onUpdateSettings: (settings: Partial<CanvasData["settings"]>) => void;
}

const PRESET_COLORS = [
  "#ffffff", "#000000", "#8b5cf6", "#6366f1", "#3b82f6", "#06b6d4",
  "#10b981", "#22c55e", "#eab308", "#f97316", "#ef4444", "#ec4899",
  "#f43f5e", "#a855f7", "#7c3aed", "#4f46e5", "#2563eb", "#0891b2",
  "#059669", "#16a34a", "#ca8a04", "#ea580c", "#dc2626", "#db2777",
];

const FONT_FAMILIES = [
  "Inter", "Space Grotesk", "Arial", "Georgia", "Times New Roman",
  "Courier New", "Verdana", "Trebuchet MS", "Palatino",
];

const ANIMATIONS = [
  { value: "none", label: "Aucune" },
  { value: "fadeIn", label: "Fondu" },
  { value: "slideUp", label: "Glissement haut" },
  { value: "slideDown", label: "Glissement bas" },
  { value: "slideLeft", label: "Glissement gauche" },
  { value: "slideRight", label: "Glissement droite" },
  { value: "scaleIn", label: "Zoom" },
  { value: "bounce", label: "Rebond" },
  { value: "rotate", label: "Rotation" },
];

export default function EditorProperties({
  element,
  onUpdate,
  canvasSettings,
  onUpdateSettings,
}: EditorPropertiesProps) {
  const [activeTab, setActiveTab] = useState<"style" | "canvas">(element ? "style" : "canvas");

  return (
    <div className="w-72 border-l border-border/50 bg-card/30 flex flex-col shrink-0">
      {/* Tabs */}
      <div className="flex border-b border-border/50">
        <button
          onClick={() => setActiveTab("style")}
          className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
            activeTab === "style" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {element ? "Proprietes" : "Proprietes"}
        </button>
        <button
          onClick={() => setActiveTab("canvas")}
          className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
            activeTab === "canvas" ? "text-primary border-b-2 border-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Canevas
        </button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-5">
          {activeTab === "style" && element ? (
            <>
              {/* Position & Size */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Move className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Position & Taille</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs text-muted-foreground">X</Label>
                    <Input
                      type="number"
                      value={Math.round(element.x)}
                      onChange={(e) => onUpdate({ x: Number(e.target.value) })}
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Y</Label>
                    <Input
                      type="number"
                      value={Math.round(element.y)}
                      onChange={(e) => onUpdate({ y: Number(e.target.value) })}
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Largeur</Label>
                    <Input
                      type="number"
                      value={Math.round(element.width)}
                      onChange={(e) => onUpdate({ width: Number(e.target.value) })}
                      className="h-8 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Hauteur</Label>
                    <Input
                      type="number"
                      value={Math.round(element.height)}
                      onChange={(e) => onUpdate({ height: Number(e.target.value) })}
                      className="h-8 text-xs"
                    />
                  </div>
                </div>
                <div className="mt-2">
                  <Label className="text-xs text-muted-foreground">Rotation</Label>
                  <div className="flex items-center gap-2">
                    <Slider
                      value={[element.rotation]}
                      onValueChange={([v]) => onUpdate({ rotation: v })}
                      min={0}
                      max={360}
                      step={1}
                      className="flex-1"
                    />
                    <span className="text-xs text-muted-foreground w-8 text-right">{element.rotation}deg</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Appearance */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Apparence</span>
                </div>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-muted-foreground">Opacite</Label>
                    <div className="flex items-center gap-2">
                      <Slider
                        value={[element.opacity * 100]}
                        onValueChange={([v]) => onUpdate({ opacity: v / 100 })}
                        min={0}
                        max={100}
                        step={1}
                        className="flex-1"
                      />
                      <span className="text-xs text-muted-foreground w-8 text-right">{Math.round(element.opacity * 100)}%</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Z-Index</Label>
                    <Input
                      type="number"
                      value={element.zIndex}
                      onChange={(e) => onUpdate({ zIndex: Number(e.target.value) })}
                      className="h-8 text-xs"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-muted-foreground">Verrouille</Label>
                    <Switch
                      checked={element.locked}
                      onCheckedChange={(locked) => onUpdate({ locked })}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-muted-foreground">Visible</Label>
                    <Switch
                      checked={element.visible}
                      onCheckedChange={(visible) => onUpdate({ visible })}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Colors */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Palette className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Couleurs</span>
                </div>
                <div className="space-y-3">
                  {(element.type === "shape" || element.type === "button" || element.type === "section") && (
                    <div>
                      <Label className="text-xs text-muted-foreground">Fond</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={element.styles.backgroundColor || "#8b5cf6"}
                          onChange={(e) =>
                            onUpdate({ styles: { ...element.styles, backgroundColor: e.target.value } })
                          }
                          className="h-8 w-8 rounded border border-border cursor-pointer"
                        />
                        <Input
                          value={element.styles.backgroundColor || "#8b5cf6"}
                          onChange={(e) =>
                            onUpdate({ styles: { ...element.styles, backgroundColor: e.target.value } })
                          }
                          className="h-8 text-xs flex-1"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {PRESET_COLORS.map((color) => (
                          <button
                            key={color}
                            onClick={() =>
                              onUpdate({ styles: { ...element.styles, backgroundColor: color } })
                            }
                            className="h-5 w-5 rounded-sm border border-border/50 hover:scale-110 transition-transform"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  {(element.type === "text" || element.type === "button") && (
                    <div>
                      <Label className="text-xs text-muted-foreground">Couleur du texte</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <input
                          type="color"
                          value={element.styles.color || "#ffffff"}
                          onChange={(e) =>
                            onUpdate({ styles: { ...element.styles, color: e.target.value } })
                          }
                          className="h-8 w-8 rounded border border-border cursor-pointer"
                        />
                        <Input
                          value={element.styles.color || "#ffffff"}
                          onChange={(e) =>
                            onUpdate({ styles: { ...element.styles, color: e.target.value } })
                          }
                          className="h-8 text-xs flex-1"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Text-specific */}
              {(element.type === "text" || element.type === "button") && (
                <>
                  <Separator />
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Settings2 className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Typographie</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-xs text-muted-foreground">Police</Label>
                        <Select
                          value={element.styles.fontFamily || "Inter"}
                          onValueChange={(v) => onUpdate({ styles: { ...element.styles, fontFamily: v } })}
                        >
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {FONT_FAMILIES.map((f) => (
                              <SelectItem key={f} value={f}>{f}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs text-muted-foreground">Taille</Label>
                          <Input
                            value={element.styles.fontSize || "18px"}
                            onChange={(e) => onUpdate({ styles: { ...element.styles, fontSize: e.target.value } })}
                            className="h-8 text-xs"
                          />
                        </div>
                        <div>
                          <Label className="text-xs text-muted-foreground">Poids</Label>
                          <Select
                            value={element.styles.fontWeight || "400"}
                            onValueChange={(v) => onUpdate({ styles: { ...element.styles, fontWeight: v } })}
                          >
                            <SelectTrigger className="h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="300">Light</SelectItem>
                              <SelectItem value="400">Regular</SelectItem>
                              <SelectItem value="500">Medium</SelectItem>
                              <SelectItem value="600">Semi-Bold</SelectItem>
                              <SelectItem value="700">Bold</SelectItem>
                              <SelectItem value="800">Extra-Bold</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Alignement</Label>
                        <div className="flex gap-1 mt-1">
                          {["left", "center", "right"].map((align) => (
                            <button
                              key={align}
                              onClick={() => onUpdate({ styles: { ...element.styles, textAlign: align } })}
                              className={`flex-1 h-8 rounded text-xs font-medium transition-colors ${
                                element.styles.textAlign === align
                                  ? "bg-primary/20 text-primary"
                                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                              }`}
                            >
                              {align === "left" ? "Gauche" : align === "center" ? "Centre" : "Droite"}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Image/Video/Audio source */}
              {(element.type === "image" || element.type === "video" || element.type === "audio") && (
                <>
                  <Separator />
                  <div>
                    <Label className="text-xs text-muted-foreground">URL de la source</Label>
                    <Input
                      value={(element.props.src as string) || ""}
                      onChange={(e) => onUpdate({ props: { ...element.props, src: e.target.value } })}
                      placeholder="https://..."
                      className="h-8 text-xs mt-1"
                    />
                  </div>
                </>
              )}

              {/* Border Radius */}
              {(element.type === "shape" || element.type === "button" || element.type === "image") && (
                <>
                  <Separator />
                  <div>
                    <Label className="text-xs text-muted-foreground">Bord arrondi</Label>
                    <Input
                      value={element.styles.borderRadius || "0px"}
                      onChange={(e) => onUpdate({ styles: { ...element.styles, borderRadius: e.target.value } })}
                      className="h-8 text-xs mt-1"
                      placeholder="8px"
                    />
                  </div>
                </>
              )}

              {/* Link */}
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Link2 className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Lien</span>
                </div>
                <div className="space-y-2">
                  <Select
                    value={element.link?.type || "none"}
                    onValueChange={(v) => {
                      if (v === "none") {
                        onUpdate({ link: undefined });
                      } else {
                        onUpdate({ link: { type: v as any, target: element.link?.target || "" } });
                      }
                    }}
                  >
                    <SelectTrigger className="h-8 text-xs">
                      <SelectValue placeholder="Aucun lien" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucun</SelectItem>
                      <SelectItem value="external">URL externe</SelectItem>
                      <SelectItem value="section">Section de la page</SelectItem>
                    </SelectContent>
                  </Select>
                  {element.link && (
                    <Input
                      value={element.link.target}
                      onChange={(e) => onUpdate({ link: { ...element.link!, target: e.target.value } })}
                      placeholder={element.link.type === "external" ? "https://..." : "#section-id"}
                      className="h-8 text-xs"
                    />
                  )}
                </div>
              </div>

              {/* Animation */}
              <Separator />
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Animation</span>
                </div>
                <Select
                  value={element.animation?.type || "none"}
                  onValueChange={(v) => {
                    if (v === "none") {
                      onUpdate({ animation: undefined });
                    } else {
                      onUpdate({
                        animation: {
                          type: v,
                          duration: element.animation?.duration || 500,
                          delay: element.animation?.delay || 0,
                          easing: element.animation?.easing || "ease-out",
                        },
                      });
                    }
                  }}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Aucune animation" />
                  </SelectTrigger>
                  <SelectContent>
                    {ANIMATIONS.map((a) => (
                      <SelectItem key={a.value} value={a.value}>{a.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {element.animation && (
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <div>
                      <Label className="text-xs text-muted-foreground">Duree (ms)</Label>
                      <Input
                        type="number"
                        value={element.animation.duration}
                        onChange={(e) =>
                          onUpdate({
                            animation: { ...element.animation!, duration: Number(e.target.value) },
                          })
                        }
                        className="h-8 text-xs"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground">Delai (ms)</Label>
                      <Input
                        type="number"
                        value={element.animation.delay}
                        onChange={(e) =>
                          onUpdate({
                            animation: { ...element.animation!, delay: Number(e.target.value) },
                          })
                        }
                        className="h-8 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : activeTab === "style" && !element ? (
            <div className="text-center py-10 text-muted-foreground">
              <Settings2 className="h-8 w-8 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Selectionnez un element pour voir ses proprietes</p>
            </div>
          ) : (
            /* Canvas Settings */
            <div className="space-y-4">
              <div>
                <Label className="text-xs text-muted-foreground">Largeur du canevas</Label>
                <Input
                  type="number"
                  value={canvasSettings.width}
                  onChange={(e) => onUpdateSettings({ width: Number(e.target.value) })}
                  className="h-8 text-xs mt-1"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Hauteur du canevas</Label>
                <Input
                  type="number"
                  value={canvasSettings.height}
                  onChange={(e) => onUpdateSettings({ height: Number(e.target.value) })}
                  className="h-8 text-xs mt-1"
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Couleur de fond</Label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="color"
                    value={canvasSettings.backgroundColor}
                    onChange={(e) => onUpdateSettings({ backgroundColor: e.target.value })}
                    className="h-8 w-8 rounded border border-border cursor-pointer"
                  />
                  <Input
                    value={canvasSettings.backgroundColor}
                    onChange={(e) => onUpdateSettings({ backgroundColor: e.target.value })}
                    className="h-8 text-xs flex-1"
                  />
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {PRESET_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => onUpdateSettings({ backgroundColor: color })}
                      className="h-5 w-5 rounded-sm border border-border/50 hover:scale-110 transition-transform"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Police par defaut</Label>
                <Select
                  value={canvasSettings.fontFamily}
                  onValueChange={(v) => onUpdateSettings({ fontFamily: v })}
                >
                  <SelectTrigger className="h-8 text-xs mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {FONT_FAMILIES.map((f) => (
                      <SelectItem key={f} value={f}>{f}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

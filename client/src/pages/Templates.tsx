import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import { TEMPLATES } from "@shared/templates";
import {
  ArrowLeft,
  Search,
  Layers,
  ArrowRight,
} from "lucide-react";
import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

const CATEGORIES = ["Tous", ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];

export default function Templates() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");

  const createMutation = trpc.project.create.useMutation({
    onSuccess: (data) => {
      setLocation(`/editor/${data.id}`);
      toast.success("Projet cree a partir du template");
    },
  });

  const filteredTemplates = useMemo(() => {
    let result = TEMPLATES;
    if (selectedCategory !== "Tous") {
      result = result.filter((t) => t.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    return result;
  }, [searchQuery, selectedCategory]);

  const handleUseTemplate = (templateId: string, templateName: string) => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    createMutation.mutate({ name: templateName, templateId });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => setLocation(isAuthenticated ? "/dashboard" : "/")}>
            <ArrowLeft className="mr-1 h-4 w-4" />
            Retour
          </Button>
          <div className="flex-1" />
          <div className="relative max-w-sm flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un template..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-secondary/50 border-border/50"
            />
          </div>
        </div>
      </header>

      <div className="container py-10">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold mb-3" style={{ fontFamily: "Space Grotesk" }}>
            Templates de Portfolios
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Choisissez un modele et personnalisez-le entierement dans l'editeur visuel
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Aucun template ne correspond a votre recherche</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((template) => (
              <div
                key={template.id}
                className="group rounded-xl border border-border/50 bg-card/50 overflow-hidden transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="h-48 bg-gradient-to-br from-primary/10 via-accent/20 to-secondary/30 flex items-center justify-center relative overflow-hidden">
                  <Layers className="h-12 w-12 text-primary/30 group-hover:text-primary/50 transition-colors" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button
                      size="sm"
                      onClick={() => handleUseTemplate(template.id, template.name)}
                      disabled={createMutation.isPending}
                    >
                      Utiliser ce template
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold">{template.name}</h3>
                    <Badge variant="secondary" className="text-xs shrink-0 ml-2">
                      {template.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {template.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {template.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-secondary/50 text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { trpc } from "@/lib/trpc";
import { getLoginUrl } from "@/const";
import {
  Plus,
  Search,
  MoreVertical,
  Pencil,
  Eye,
  Copy,
  Trash2,
  Layers,
  LayoutGrid,
  Settings,
  LogOut,
  FolderOpen,
  Clock,
} from "lucide-react";
import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { TEMPLATES } from "@shared/templates";

export default function Dashboard() {
  const { user, loading: authLoading, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [newProjectName, setNewProjectName] = useState("Mon Portfolio");

  const utils = trpc.useUtils();
  const projectsQuery = trpc.project.list.useQuery(undefined, { enabled: isAuthenticated });
  const createMutation = trpc.project.create.useMutation({
    onSuccess: (data) => {
      utils.project.list.invalidate();
      setShowNewDialog(false);
      setLocation(`/editor/${data.id}`);
      toast.success("Projet cree");
    },
  });
  const deleteMutation = trpc.project.delete.useMutation({
    onSuccess: () => {
      utils.project.list.invalidate();
      setDeleteId(null);
      toast.success("Projet supprime");
    },
  });
  const duplicateMutation = trpc.project.duplicate.useMutation({
    onSuccess: () => {
      utils.project.list.invalidate();
      toast.success("Projet duplique");
    },
  });

  const filteredProjects = useMemo(() => {
    if (!projectsQuery.data) return [];
    if (!searchQuery.trim()) return projectsQuery.data;
    const q = searchQuery.toLowerCase();
    return projectsQuery.data.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
    );
  }, [projectsQuery.data, searchQuery]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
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

  const handleCreateProject = (templateId?: string) => {
    createMutation.mutate({
      name: newProjectName || "Mon Portfolio",
      templateId: templateId,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-border/50 bg-card/30">
        <div className="flex h-16 items-center gap-2 px-6 border-b border-border/50">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Layers className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-semibold" style={{ fontFamily: "Space Grotesk" }}>
            PortfolioBuilder
          </span>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          <SidebarItem icon={LayoutGrid} label="Tableau de bord" active />
          <SidebarItem icon={FolderOpen} label="Mes Projets" active={false} />
          <SidebarItem icon={Layers} label="Templates" onClick={() => setLocation("/templates")} />
          <SidebarItem icon={Settings} label="Parametres" />
        </nav>
        <div className="p-4 border-t border-border/50">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-3 w-full rounded-lg px-3 py-2 hover:bg-accent/50 transition-colors text-left">
                <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium text-primary">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user?.name || "Utilisateur"}</p>
                  <p className="text-xs text-muted-foreground truncate">{user?.email || ""}</p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={logout} className="text-destructive focus:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Deconnexion
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between px-6 lg:px-8">
            <div className="flex items-center gap-4 flex-1">
              <div className="lg:hidden flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center">
                  <Layers className="h-3.5 w-3.5 text-primary-foreground" />
                </div>
              </div>
              <div className="relative max-w-md flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un projet..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-secondary/50 border-border/50"
                />
              </div>
            </div>
            <Button size="sm" onClick={() => setShowNewDialog(true)}>
              <Plus className="mr-1 h-4 w-4" />
              Nouveau projet
            </Button>
          </div>
        </header>

        <div className="p-6 lg:p-8 space-y-10">
          {/* Welcome */}
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk" }}>
              Bonjour, {user?.name?.split(" ")[0] || "Createur"} !
            </h1>
            <p className="text-muted-foreground mt-1">
              Que souhaitez-vous creer aujourd'hui ?
            </p>
          </div>

          {/* Quick Start */}
          <div>
            <button
              onClick={() => setShowNewDialog(true)}
              className="w-full sm:w-auto inline-flex items-center gap-3 rounded-xl border-2 border-dashed border-primary/30 bg-primary/5 px-8 py-5 transition-all hover:border-primary/60 hover:bg-primary/10"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                <Plus className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Creer un nouveau portfolio</p>
                <p className="text-sm text-muted-foreground">Commencez de zero ou partez d'un template</p>
              </div>
            </button>
          </div>

          {/* Recent Projects */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Clock className="h-5 w-5 text-muted-foreground" />
                Mes Projets Recents
              </h2>
              {(projectsQuery.data?.length ?? 0) > 4 && (
                <Button variant="ghost" size="sm" className="text-muted-foreground">
                  Voir tout
                </Button>
              )}
            </div>

            {projectsQuery.isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="overflow-hidden border-border/50">
                    <Skeleton className="h-40 w-full" />
                    <CardContent className="p-4 space-y-2">
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-3 w-1/2" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="h-16 w-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
                  <FolderOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold mb-1">
                  {searchQuery ? "Aucun resultat" : "Aucun projet"}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery
                    ? "Essayez un autre terme de recherche"
                    : "Creez votre premier portfolio pour commencer"}
                </p>
                {!searchQuery && (
                  <Button size="sm" onClick={() => setShowNewDialog(true)}>
                    <Plus className="mr-1 h-4 w-4" />
                    Creer un projet
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onEdit={() => setLocation(`/editor/${project.id}`)}
                    onDuplicate={() => duplicateMutation.mutate({ id: project.id })}
                    onDelete={() => setDeleteId(project.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Templates Showcase */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Pour Demarrer</h2>
              <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={() => setLocation("/templates")}>
                Tous les templates
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEMPLATES.slice(0, 3).map((template) => (
                <button
                  key={template.id}
                  onClick={() => {
                    setNewProjectName(template.name);
                    createMutation.mutate({ name: template.name, templateId: template.id });
                  }}
                  className="group text-left rounded-xl border border-border/50 bg-card/50 overflow-hidden transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="h-36 bg-gradient-to-br from-primary/20 via-accent/30 to-secondary flex items-center justify-center">
                    <Layers className="h-10 w-10 text-primary/40 group-hover:text-primary/60 transition-colors" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium mb-1">{template.name}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{template.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* New Project Dialog */}
      <Dialog open={showNewDialog} onOpenChange={setShowNewDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nouveau projet</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Nom du projet</label>
              <Input
                value={newProjectName}
                onChange={(e) => setNewProjectName(e.target.value)}
                placeholder="Mon Portfolio"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowNewDialog(false)}>
              Annuler
            </Button>
            <Button
              onClick={() => handleCreateProject()}
              disabled={createMutation.isPending}
            >
              {createMutation.isPending ? "Creation..." : "Creer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer ce projet ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irreversible. Le projet et toutes ses donnees seront definitivement supprimes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => deleteId && deleteMutation.mutate({ id: deleteId })}
            >
              {deleteMutation.isPending ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm transition-colors ${
        active
          ? "bg-primary/10 text-primary font-medium"
          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function ProjectCard({
  project,
  onEdit,
  onDuplicate,
  onDelete,
}: {
  project: { id: number; name: string; description: string | null; updatedAt: Date; thumbnail: string | null };
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  return (
    <Card className="group overflow-hidden border-border/50 bg-card/50 transition-all hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5">
      <button onClick={onEdit} className="w-full text-left">
        <div className="h-40 bg-gradient-to-br from-secondary via-muted to-accent flex items-center justify-center relative">
          {project.thumbnail ? (
            <img src={project.thumbnail} alt={project.name} className="w-full h-full object-cover" />
          ) : (
            <Layers className="h-10 w-10 text-muted-foreground/30" />
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex gap-2">
              <div className="h-9 w-9 rounded-lg bg-white/90 flex items-center justify-center">
                <Pencil className="h-4 w-4 text-gray-900" />
              </div>
              <div className="h-9 w-9 rounded-lg bg-white/90 flex items-center justify-center">
                <Eye className="h-4 w-4 text-gray-900" />
              </div>
            </div>
          </div>
        </div>
      </button>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <h3 className="font-medium truncate">{project.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Modifie le {new Date(project.updatedAt).toLocaleDateString("fr-FR")}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-accent/50 transition-colors shrink-0">
                <MoreVertical className="h-4 w-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit}>
                <Pencil className="mr-2 h-4 w-4" />
                Modifier
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDuplicate}>
                <Copy className="mr-2 h-4 w-4" />
                Dupliquer
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-destructive focus:text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}

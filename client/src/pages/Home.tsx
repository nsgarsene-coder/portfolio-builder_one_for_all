import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { ArrowRight, Layers, MousePointer2, Code2, Palette, Sparkles, Download } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect } from "react";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!loading && isAuthenticated) {
      setLocation("/dashboard");
    }
  }, [loading, isAuthenticated, setLocation]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Layers className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold" style={{ fontFamily: "Space Grotesk" }}>
              PortfolioBuilder
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setLocation("/templates")}>
              Templates
            </Button>
            <Button size="sm" onClick={() => { window.location.href = getLoginUrl(); }}>
              Commencer
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Creez votre portfolio sans ecrire une seule ligne de code
            </div>
            <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl" style={{ fontFamily: "Space Grotesk" }}>
              Votre portfolio,{" "}
              <span className="bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                votre vision
              </span>
            </h1>
            <p className="mb-10 text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
              Un editeur visuel intuitif comme Canva, mais pour creer des sites web professionnels.
              Glissez, deposez, personnalisez. Le code se genere automatiquement.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-base px-8 h-12 shadow-lg shadow-primary/25" onClick={() => { window.location.href = getLoginUrl(); }}>
                Creer mon portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-base px-8 h-12" onClick={() => setLocation("/templates")}>
                Voir les templates
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 border-t border-border/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "Space Grotesk" }}>
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Des outils puissants dans une interface simple
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: MousePointer2, title: "Glisser-Deposer", desc: "Placez les elements exactement ou vous le souhaitez. Chaque point de la page est interactif." },
              { icon: Palette, title: "Outils de Design", desc: "Formes, couleurs, pinceaux, polices. Tout pour exprimer votre creativite." },
              { icon: Layers, title: "10+ Templates", desc: "Des modeles professionnels pour demarrer rapidement, entierement personnalisables." },
              { icon: Code2, title: "Code en Temps Reel", desc: "Le code HTML, CSS et React se genere automatiquement en arriere-plan." },
              { icon: Download, title: "Export Complet", desc: "Telechargez le code source de votre site et deployez-le ou vous voulez." },
              { icon: Sparkles, title: "Animations & Effets", desc: "Ajoutez des animations CSS et des interactions en un seul clic." },
            ].map((feature, i) => (
              <div key={i} className="group rounded-xl border border-border/50 bg-card/50 p-6 transition-all hover:border-primary/30 hover:bg-card">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-border/30">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "Space Grotesk" }}>
              Pret a creer ?
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Rejoignez la plateforme et creez votre portfolio en quelques minutes.
            </p>
            <Button size="lg" className="text-base px-8 h-12 shadow-lg shadow-primary/25" onClick={() => { window.location.href = getLoginUrl(); }}>
              Commencer gratuitement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-8">
        <div className="container flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            <span>PortfolioBuilder</span>
          </div>
          <span>2026 - Tous droits reserves</span>
        </div>
      </footer>
    </div>
  );
}

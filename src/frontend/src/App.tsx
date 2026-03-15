import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Toaster } from "@/components/ui/sonner";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Facebook,
  GraduationCap,
  Instagram,
  Mail,
  Menu,
  Star,
  Twitter,
  User,
  X,
  Youtube,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  type Articulo,
  articulos,
  categorias,
  estrategias,
  herramientas,
  recursos,
} from "./data/content";

function ArticleModal({
  article,
  onClose,
}: {
  article: Articulo;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-8 md:pt-16"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      role="presentation"
      data-ocid="article.modal"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-border gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="secondary">{article.categoria}</Badge>
              {article.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            <h2 className="font-display font-bold text-xl md:text-2xl text-foreground leading-snug">
              {article.titulo}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {article.autor}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {article.tiempo} de lectura
              </span>
              <span>{article.fecha}</span>
            </div>
          </div>
          <button
            type="button"
            data-ocid="article.modal.close_button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-muted transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1">
          <div className="p-6 md:p-8">
            {/* Featured image */}
            <div className="rounded-xl overflow-hidden mb-8 h-56 md:h-72">
              <img
                src={article.imagen}
                alt={article.titulo}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Lead paragraph */}
            <p className="text-base md:text-lg text-muted-foreground italic border-l-4 border-primary/30 pl-4 mb-8 leading-relaxed">
              {article.extracto}
            </p>

            {/* Article body */}
            <div className="prose prose-slate max-w-none space-y-5">
              {article.contenido.map((parrafo) => (
                <p
                  key={parrafo.slice(0, 30)}
                  className="text-base text-foreground leading-relaxed"
                >
                  {parrafo}
                </p>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Escrito por{" "}
                <span className="font-semibold text-foreground">
                  {article.autor}
                </span>
              </div>
              <Button
                data-ocid="article.modal.close_button"
                variant="outline"
                size="sm"
                onClick={onClose}
              >
                Cerrar artículo
              </Button>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border shadow-xs">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 gradient-card rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-primary">
            Edu<span className="text-secondary">Docentes</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {[
            { label: "Inicio", id: "inicio" },
            { label: "Recursos", id: "recursos" },
            { label: "Estrategias", id: "estrategias" },
            { label: "Planificación", id: "herramientas" },
            { label: "Blog", id: "blog" },
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              data-ocid={`nav.${item.id}.link`}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button
            data-ocid="nav.newsletter.button"
            size="sm"
            className="gradient-card text-white hover:opacity-90"
            onClick={() => scrollTo("newsletter")}
          >
            Suscribirme
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          data-ocid="nav.menu.toggle"
          className="md:hidden p-2 rounded-md text-muted-foreground hover:text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-3 flex flex-col gap-3">
          {[
            { label: "Inicio", id: "inicio" },
            { label: "Recursos", id: "recursos" },
            { label: "Estrategias", id: "estrategias" },
            { label: "Herramientas", id: "herramientas" },
            { label: "Blog", id: "blog" },
          ].map((item) => (
            <button
              type="button"
              key={item.id}
              data-ocid={`mobile.nav.${item.id}.link`}
              onClick={() => scrollTo(item.id)}
              className="text-left text-sm font-medium py-2 text-foreground hover:text-primary transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative gradient-hero overflow-hidden py-20 md:py-32"
    >
      {/* Background image overlay */}
      <div
        className="absolute inset-0 opacity-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-edudocentes.dim_1200x600.jpg')",
        }}
      />
      {/* Decorative circles */}
      <div
        className="absolute top-10 right-10 w-64 h-64 rounded-full opacity-10"
        style={{ background: "oklch(0.75 0.15 75)" }}
      />
      <div
        className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full opacity-10"
        style={{ background: "oklch(0.55 0.14 145)" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <Badge className="mb-4 bg-secondary/20 text-secondary border-secondary/30 hover:bg-secondary/30">
            ✨ Portal Educativo #1 para Docentes
          </Badge>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-6 text-balance">
            El Portal Educativo para{" "}
            <span className="text-secondary italic">Docentes Modernos</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl leading-relaxed">
            Estrategias pedagógicas, recursos didácticos y herramientas
            digitales para transformar tu práctica docente y empoderar el
            aprendizaje de tus estudiantes.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              data-ocid="hero.explore.primary_button"
              size="lg"
              className="gradient-amber text-foreground font-semibold hover:opacity-90 shadow-lg"
              onClick={() => scrollTo("categorias")}
            >
              Explorar Recursos
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              data-ocid="hero.blog.secondary_button"
              size="lg"
              variant="outline"
              className="border-white/40 text-white hover:bg-white/10 hover:text-white"
              onClick={() => scrollTo("blog")}
            >
              Ver Artículos
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { numero: "+2,500", label: "Docentes activos" },
              { numero: "+180", label: "Recursos gratuitos" },
              { numero: "+120", label: "Artículos publicados" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-secondary">
                  {stat.numero}
                </div>
                <div className="text-sm text-blue-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoriasSection() {
  return (
    <section id="categorias" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Explora por Categoría
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Encuentra exactamente lo que necesitas para mejorar tu práctica
            docente.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categorias.map((cat, i) => (
            <button
              type="button"
              key={cat.nombre}
              data-ocid={`categoria.item.${i + 1}`}
              className="group bg-white rounded-xl p-5 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              <div
                className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform`}
              >
                {cat.icono}
              </div>
              <div className="text-xs font-semibold text-foreground leading-tight mb-1">
                {cat.nombre}
              </div>
              <div className="text-xs text-muted-foreground">
                {cat.cantidad} recursos
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticulosSection({
  onArticleClick,
}: {
  onArticleClick: (a: Articulo) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? articulos : articulos.slice(0, 6);

  return (
    <section id="blog" className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Artículos Recientes
            </h2>
            <p className="text-muted-foreground">
              Contenido actualizado semanalmente por expertos en educación
            </p>
          </div>
          <Button
            data-ocid="articulos.ver-todos.button"
            variant="ghost"
            className="hidden md:flex text-primary gap-1"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "Ver menos" : "Ver todos"}{" "}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((art, i) => (
            <Card
              key={art.id}
              data-ocid={`articulo.item.${i + 1}`}
              className="group overflow-hidden border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              onClick={() => onArticleClick(art)}
            >
              <div className="overflow-hidden h-48">
                <img
                  src={art.imagen}
                  alt={art.titulo}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader className="pb-2">
                <Badge variant="secondary" className="w-fit text-xs mb-1">
                  {art.categoria}
                </Badge>
                <h3 className="font-display font-semibold text-base text-foreground leading-snug group-hover:text-primary transition-colors">
                  {art.titulo}
                </h3>
              </CardHeader>
              <CardContent className="pb-3">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {art.extracto}
                </p>
              </CardContent>
              <CardFooter className="pt-0 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {art.autor.split(" ")[0]} {art.autor.split(" ")[1]}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {art.tiempo}
                  </span>
                </div>
                <Button
                  data-ocid={`articulo.leer.button.${i + 1}`}
                  variant="ghost"
                  size="sm"
                  className="text-xs text-primary hover:text-primary gap-1 px-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    onArticleClick(art);
                  }}
                >
                  Leer más <ArrowRight className="w-3 h-3" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {!showAll && articulos.length > 6 && (
          <div className="text-center mt-10">
            <Button
              data-ocid="articulos.cargar-mas.button"
              variant="outline"
              size="lg"
              onClick={() => setShowAll(true)}
              className="text-primary border-primary/30 hover:bg-primary/5"
            >
              Ver los {articulos.length - 6} artículos restantes
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

function EstrategiasSection() {
  return (
    <section id="estrategias" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Estrategias Pedagógicas
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Metodologías probadas que transforman el proceso de
            enseñanza-aprendizaje.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {estrategias.map((est, i) => (
            <Card
              key={est.id}
              data-ocid={`estrategia.item.${i + 1}`}
              className="border-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 group"
            >
              <CardHeader>
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform inline-block">
                  {est.icono}
                </div>
                <span
                  className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full w-fit ${est.dificultadColor}`}
                >
                  {est.dificultad}
                </span>
                <h3 className="font-display font-bold text-base text-foreground mt-2 leading-snug">
                  {est.nombre}
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {est.descripcion}
                </p>
                <ul className="space-y-1">
                  {est.beneficios.map((b) => (
                    <li
                      key={b}
                      className="text-xs text-muted-foreground flex items-center gap-1"
                    >
                      <Star className="w-3 h-3 text-secondary fill-secondary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  data-ocid={`estrategia.ver.button.${i + 1}`}
                  variant="outline"
                  size="sm"
                  className="w-full text-primary border-primary/30 hover:bg-primary/5"
                >
                  Explorar estrategia
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function RecursosSection() {
  return (
    <section id="recursos" className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              Recursos Descargables
            </h2>
            <p className="text-muted-foreground">
              Materiales listos para usar en tu práctica docente
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recursos.map((rec, i) => (
            <div
              key={rec.id}
              data-ocid={`recurso.item.${i + 1}`}
              className="bg-white rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 p-5 flex gap-4 group hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                {rec.icono}
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-1 ${rec.tipoColor}`}
                >
                  {rec.tipo}
                </span>
                <h3 className="font-semibold text-sm text-foreground mb-1 leading-snug">
                  {rec.titulo}
                </h3>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {rec.descripcion}
                </p>
                <Button
                  data-ocid={`recurso.download.button.${i + 1}`}
                  size="sm"
                  className="h-7 text-xs gradient-card text-white hover:opacity-90"
                >
                  <Download className="w-3 h-3 mr-1" />
                  Descargar
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HerramientasSection() {
  return (
    <section id="herramientas" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Herramientas Digitales
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Las mejores plataformas para llevar tu enseñanza al siguiente nivel.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {herramientas.map((h, i) => (
            <div
              key={h.id}
              data-ocid={`herramienta.item.${i + 1}`}
              className="bg-white rounded-xl border border-border shadow-card hover:shadow-card-hover transition-all duration-300 p-6 group hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl gradient-card flex items-center justify-center text-3xl group-hover:scale-110 transition-transform">
                  {h.emoji}
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-foreground">
                    {h.nombre}
                  </h3>
                  <Badge
                    variant="outline"
                    className="text-xs border-primary/20 text-primary"
                  >
                    {h.categoria}
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {h.descripcion}
              </p>
              <a
                href={h.url}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={`herramienta.link.${i + 1}`}
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-primary border-primary/30 hover:bg-primary/5"
                >
                  Visitar herramienta
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogDestacadoSection({
  onArticleClick,
}: {
  onArticleClick: (a: Articulo) => void;
}) {
  const destacados = articulos.slice(0, 3);
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Lecturas Recomendadas
          </h2>
          <p className="text-muted-foreground">
            Artículos en profundidad para tu desarrollo profesional
          </p>
        </div>
        <div className="space-y-8">
          {destacados.map((art, i) => (
            <div
              key={art.id}
              data-ocid={`blog.item.${i + 1}`}
              className="bg-white rounded-2xl border border-border shadow-card overflow-hidden group hover:shadow-card-hover transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row">
                <div className="md:w-72 h-52 md:h-auto overflow-hidden flex-shrink-0">
                  <img
                    src={art.imagen}
                    alt={art.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <Badge variant="secondary">{art.categoria}</Badge>
                      {art.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                      {art.titulo}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {art.extracto}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {art.autor}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {art.tiempo} de lectura
                      </span>
                      <span className="hidden md:block">{art.fecha}</span>
                    </div>
                    <Button
                      data-ocid={`blog.leer.button.${i + 1}`}
                      className="gradient-card text-white hover:opacity-90 text-sm"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onArticleClick(art);
                      }}
                    >
                      Leer artículo <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast.success(
        "¡Suscripción exitosa! Recibirás recursos gratis cada semana.",
      );
    }, 1000);
  };

  return (
    <section
      id="newsletter"
      className="py-20 gradient-hero relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10"
        style={{
          background: "oklch(0.75 0.15 75)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl gradient-amber flex items-center justify-center">
            <Mail className="w-8 h-8 text-foreground" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Recibe recursos gratis{" "}
            <span className="text-secondary italic">cada semana</span>
          </h2>
          <p className="text-blue-200 mb-8 text-lg">
            Únete a más de 2,500 docentes que reciben estrategias, recursos
            descargables y herramientas educativas directamente en su correo.
          </p>
          <form
            data-ocid="newsletter.panel"
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <Input
              data-ocid="newsletter.email.input"
              type="email"
              placeholder="tu@correo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-white/10 border-white/30 text-white placeholder:text-blue-300 focus:ring-secondary"
            />
            <Button
              data-ocid="newsletter.subscribe.submit_button"
              type="submit"
              disabled={loading}
              className="gradient-amber text-foreground font-semibold hover:opacity-90 whitespace-nowrap"
            >
              {loading ? "Enviando..." : "Suscribirme"}
            </Button>
          </form>
          <p className="text-xs text-blue-300 mt-4">
            Sin spam. Cancela cuando quieras. 100% gratuito.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-foreground text-blue-100 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 gradient-card rounded-lg flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                Edu<span className="text-secondary">Docentes</span>
              </span>
            </div>
            <p className="text-sm text-blue-300 leading-relaxed">
              El portal educativo para docentes que quieren transformar su
              práctica y potenciar el aprendizaje.
            </p>
            <div className="flex gap-3 mt-4">
              <a
                href="/"
                data-ocid="footer.facebook.link"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="/"
                data-ocid="footer.twitter.link"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="/"
                data-ocid="footer.youtube.link"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="/"
                data-ocid="footer.instagram.link"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-secondary flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-3">Contenido</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Estrategias Pedagógicas",
                "Planificación de Clases",
                "Herramientas Digitales",
                "Evaluación Formativa",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="text-blue-300 hover:text-secondary transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Recursos</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Guías Descargables",
                "Plantillas",
                "Actividades",
                "Videos Tutoriales",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="text-blue-300 hover:text-secondary transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Comunidad</h4>
            <ul className="space-y-2 text-sm">
              {[
                "Newsletter Semanal",
                "Foro de Docentes",
                "Webinars Gratuitos",
                "Acerca de nosotros",
              ].map((l) => (
                <li key={l}>
                  <a
                    href="/"
                    className="text-blue-300 hover:text-secondary transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-blue-300">
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>© {year} EduDocentes. Todos los derechos reservados.</span>
          </div>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
          >
            Hecho con ❤️ usando caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [selectedArticle, setSelectedArticle] = useState<Articulo | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}
      <Header />
      <main>
        <HeroSection />
        <CategoriasSection />
        <ArticulosSection onArticleClick={setSelectedArticle} />
        <EstrategiasSection />
        <RecursosSection />
        <HerramientasSection />
        <BlogDestacadoSection onArticleClick={setSelectedArticle} />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}

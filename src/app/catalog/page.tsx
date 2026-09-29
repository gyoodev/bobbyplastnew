"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Footer from "@/components/bobbyplast/Footer";
import { useLanguage } from "@/context/language-context";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAnimeInView } from "@/lib/anime";
import {
  FileText,
  Download,
  ExternalLink,
  Maximize2,
  Minimize2,
  Printer,
  Sparkles,
  ShieldCheck,
  Layers,
  Building2,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Info,
  BookOpen,
  X,
  Calculator,
} from "lucide-react";

export default function CatalogPage() {
  const { t } = useLanguage();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const headerRef = useAnimeInView<HTMLDivElement>({ translateY: [14, 0], duration: 500 });
  const highlightsRef = useAnimeInView<HTMLDivElement>({ stagger: 80, translateY: [14, 0], duration: 500 });
  const viewerRef = useAnimeInView<HTMLDivElement>({ translateY: [16, 0], duration: 600 });

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle escape key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  const handlePrint = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.print();
        return;
      } catch (err) {
        // Cross-origin fallback
      }
    }
    window.open("/docs/catalog.pdf", "_blank");
  };

  const catalogPillars = [
    {
      icon: Building2,
      title: t("PVC Профилни Системи"),
      description: t("5- и 6-камерни немски системи Schüco и Aluplast с отлична топло- и звукоизолация."),
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
    {
      icon: Layers,
      title: t("Алуминиева Архитектура"),
      description: t("Системи с прекъснат термомост, структурни окачени фасади и вентилируеми решения."),
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      border: "border-amber-500/20",
    },
    {
      icon: ShieldCheck,
      title: t("Панорамно Плъзгане"),
      description: t("Hebe-Schiebe повдигащо-плъзгащи механизми за максимална светлина и термозащита."),
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    },
    {
      icon: Sparkles,
      title: t("Стъклопакети & Обков"),
      description: t("Високоенергийни стъкла 4-сезона, троен стъклопакет с аргон и анти-взлом обков."),
      color: "text-sky-500",
      bg: "bg-sky-500/10",
      border: "border-sky-500/20",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-grow pt-24 md:pt-32 pb-20">
        
        {/* Hero Header */}
        <div className="container mx-auto px-4 max-w-6xl mb-12 text-center">
          <div ref={headerRef} className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-bold uppercase tracking-wider">
              <BookOpen className="w-4 h-4 text-accent" />
              <span>{t("Официален Продуктов Каталог")}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground">
              {t("Архитектурен Каталог")}{" "}
              <span className="gradient-text">2026</span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              {t("Разгледайте пълната продуктова гама на BobbyPlast: сертифицирани немски PVC и алуминиеви профилни системи, конструктивни разрези, технически коефициенти и богата цветова палитра.")}
            </p>

            {/* Document Metadata Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/60 border border-border/60 font-mono">
                <FileText className="w-3.5 h-3.5 text-primary" />
                PDF • 15.2 MB
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/60 border border-border/60">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                {t("Пълна заводска спецификация")}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted/60 border border-border/60">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                {t("Издание 2026")}
              </span>
            </div>
          </div>
        </div>

        {/* Highlights Bar */}
        <div className="container mx-auto px-4 max-w-6xl mb-12">
          <div ref={highlightsRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {catalogPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-border/70 bg-card/60 backdrop-blur-xs shadow-xs hover:border-primary/40 hover:shadow-md transition-all group"
              >
                <div className={`p-3 rounded-xl w-fit ${pillar.bg} ${pillar.color} border ${pillar.border} mb-3 group-hover:scale-105 transition-transform`}>
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-foreground text-sm mb-1">{pillar.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PDF Embedded Reader Section */}
        <div className="container mx-auto px-4 max-w-6xl mb-16">
          <div
            ref={viewerRef}
            className="rounded-3xl border border-border/80 bg-card shadow-2xl overflow-hidden glass-panel-elevated"
          >
            {/* Top Toolbar */}
            <div className="p-4 sm:p-5 border-b border-border/60 bg-muted/40 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                  <FileText className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm sm:text-base flex items-center gap-2">
                    <span>BobbyPlast-Catalog-2026.pdf</span>
                    <Badge variant="outline" className="text-[10px] hidden sm:inline-flex">
                      v2026.1
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground hidden sm:block">
                    {t("Официално печатно издание с висока резолюция")}
                  </p>
                </div>
              </div>

              {/* Toolbar Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="rounded-xl text-xs gap-1.5 h-9"
                  title={t("Отвори в нов раздел")}
                >
                  <a href="/docs/catalog.pdf" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t("Нов раздел")}</span>
                  </a>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handlePrint}
                  className="rounded-xl text-xs gap-1.5 h-9 hidden md:inline-flex"
                  title={t("Печат")}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t("Печат")}</span>
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsFullscreen(true)}
                  className="rounded-xl text-xs gap-1.5 h-9"
                  title={t("Цял екран")}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t("Цял екран")}</span>
                </Button>

                <Button
                  asChild
                  size="sm"
                  className="rounded-xl text-xs font-bold gap-1.5 h-9 bg-primary text-primary-foreground shadow-md"
                >
                  <a href="/docs/catalog.pdf" download="BobbyPlast-Catalog-2026.pdf">
                    <Download className="w-3.5 h-3.5" />
                    <span>{t("Свали PDF")}</span>
                  </a>
                </Button>
              </div>
            </div>

            {/* Mobile Helper Notice */}
            {isMobile && (
              <div className="p-4 bg-primary/5 border-b border-primary/20 text-xs text-foreground flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-accent shrink-0" />
                  <span>{t("За най-добро мобилно изживяване, отворете или изтеглете документа.")}</span>
                </div>
                <Button asChild size="sm" variant="outline" className="h-7 text-xs shrink-0 rounded-lg">
                  <a href="/docs/catalog.pdf" target="_blank" rel="noopener noreferrer">
                    {t("Отвори")}
                  </a>
                </Button>
              </div>
            )}

            {/* Embedded PDF Viewer Container */}
            <div className="relative w-full h-[650px] sm:h-[800px] lg:h-[950px] bg-slate-950/5 dark:bg-slate-950/40">
              <object
                data="/docs/catalog.pdf#toolbar=1&navpanes=1&scrollbar=1&view=FitH"
                type="application/pdf"
                className="w-full h-full"
              >
                <iframe
                  ref={iframeRef}
                  src="/docs/catalog.pdf#toolbar=1&navpanes=1&scrollbar=1&view=FitH"
                  title="BobbyPlast Catalog 2026"
                  className="w-full h-full border-0"
                >
                  {/* Fallback for browsers that cannot display PDF inside iframe */}
                  <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4">
                    <FileText className="w-16 h-16 text-muted-foreground opacity-50" />
                    <h3 className="text-lg font-bold text-foreground">
                      {t("Вашият браузър не поддържа директен преглед на PDF.")}
                    </h3>
                    <p className="text-xs text-muted-foreground max-w-md">
                      {t("Можете да изтеглите официалния каталог или да го отворите директно в нов раздел.")}
                    </p>
                    <div className="flex gap-3">
                      <Button asChild className="rounded-xl">
                        <a href="/docs/catalog.pdf" download="BobbyPlast-Catalog-2026.pdf">
                          <Download className="w-4 h-4 mr-1.5" />
                          {t("Свали PDF Каталог")}
                        </a>
                      </Button>
                      <Button asChild variant="outline" className="rounded-xl">
                        <a href="/docs/catalog.pdf" target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1.5" />
                          {t("Отвори в нов раздел")}
                        </a>
                      </Button>
                    </div>
                  </div>
                </iframe>
              </object>
            </div>

            {/* Bottom Status & Info Bar */}
            <div className="p-3.5 sm:p-4 border-t border-border/60 bg-muted/20 text-xs text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                <span>{t("Всички права запазени © 2026 BobbyPlast. Официално техническо ръководство.")}</span>
              </div>
              <div className="flex items-center gap-4">
                <span>{t("Размер:")} 15.2 MB</span>
                <span>{t("Формат:")} PDF (A4)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fullscreen Overlay Modal */}
        {isFullscreen && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col animate-in fade-in duration-200">
            {/* Fullscreen Header */}
            <div className="px-6 py-4 bg-background/95 border-b border-border/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary" />
                <span className="font-bold text-sm text-foreground">
                  BobbyPlast-Catalog-2026.pdf
                </span>
                <Badge variant="secondary" className="text-xs">
                  {t("Цял екран")}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="outline" className="rounded-xl text-xs gap-1.5">
                  <a href="/docs/catalog.pdf" download="BobbyPlast-Catalog-2026.pdf">
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t("Свали")}</span>
                  </a>
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsFullscreen(false)}
                  className="rounded-xl text-xs gap-1.5"
                  title="Close (Esc)"
                >
                  <Minimize2 className="w-4 h-4" />
                  <span className="hidden sm:inline">{t("Затвори")}</span>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setIsFullscreen(false)}
                  className="rounded-xl h-8 w-8 ml-1"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Fullscreen PDF frame */}
            <div className="flex-1 w-full h-full bg-slate-950">
              <iframe
                src="/docs/catalog.pdf#toolbar=1&navpanes=1&scrollbar=1&view=FitH"
                title="BobbyPlast Catalog 2026 Fullscreen"
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* Conversion & Call to Action Banner */}
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-primary/15 via-card to-background border border-primary/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-2 text-center md:text-left">
              <Badge className="bg-primary/20 text-primary border-primary/30 mb-2">
                {t("Индивидуално Проектиране")}
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                {t("Харесахте конкретно решение от каталога?")}
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl">
                {t("Нашите инженери ще изчислят точна оферта според вашите архитектурни размери и ще организират безплатен оглед на място.")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
              <Button asChild size="lg" className="rounded-xl font-bold bg-primary text-primary-foreground shadow-lg gap-2">
                <Link href="/calculator">
                  <Calculator className="w-4 h-4" />
                  <span>{t("Към Калкулатор")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-xl">
                <a href="tel:+359897893963" className="inline-flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-accent" />
                  <span>{t("Консултация")}</span>
                </a>
              </Button>
            </div>
          </div>
        </div>

      </main>
      <Footer socialLinks={[]} />
    </div>
  );
}

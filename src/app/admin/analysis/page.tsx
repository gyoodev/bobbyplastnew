"use client";

import { useEffect } from "react";
import { useAdmin } from "@/context/admin-context";
import { useLanguage } from "@/context/language-context";
import { translations } from "@/lib/data/translations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, ShieldCheck, Footprints, Search, Activity, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const analysisCategories = [
  { id: "performance", icon: Rocket, score: 8, rating: "8/10", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  { id: "security", icon: ShieldCheck, score: 9, rating: "9/10", color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { id: "accessibility", icon: Footprints, score: 7, rating: "7/10", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { id: "seo", icon: Search, score: 7, rating: "7/10", color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
];

export default function AnalysisPage() {
  const { setPageTitle } = useAdmin();
  const { language } = useLanguage();
  const t = translations[language].adminAnalysis;

  useEffect(() => {
    setPageTitle(t.title);
  }, [setPageTitle, language, t.title]);

  const avgScore = (
    analysisCategories.reduce((acc, curr) => acc + curr.score, 0) / analysisCategories.length
  ).toFixed(1);

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 max-w-6xl mx-auto">
      {/* Header Executive Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card/90 to-primary/5 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider bg-background/50 border-primary/30 text-primary">
                System Audit 2026
              </Badge>
              <span className="flex items-center gap-1 text-xs text-emerald-500 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {language === 'BG' ? 'Всички системи работят' : 'All systems optimal'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              {t.title}
            </h1>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              {t.description}
            </p>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-background/80 border border-border/60 shadow-xs backdrop-blur-sm">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight text-foreground">{avgScore} / 10</div>
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                {language === 'BG' ? 'Общ рейтинг' : 'Overall Index'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of 4 Analysis Categories */}
      <div className="grid md:grid-cols-2 gap-6">
        {analysisCategories.map((categoryInfo) => {
          const category = t[categoryInfo.id as keyof typeof t] as any;
          const Icon = categoryInfo.icon;
          const percentage = categoryInfo.score * 10;

          return (
            <Card
              key={categoryInfo.id}
              className="rounded-2xl border border-border/70 bg-card/70 backdrop-blur-xs shadow-xs overflow-hidden flex flex-col justify-between hover:border-primary/40 transition-colors"
            >
              <div>
                <CardHeader className="border-b border-border/60 bg-muted/20 pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${categoryInfo.bg} ${categoryInfo.color} border ${categoryInfo.border}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-bold">{category.title}</CardTitle>
                        <CardDescription className="text-xs">{category.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline" className={`font-mono text-sm font-bold ${categoryInfo.color} border-current/30`}>
                      {categoryInfo.rating}
                    </Badge>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden mt-3">
                    <div
                      className={`h-full rounded-full ${categoryInfo.score >= 8 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </CardHeader>

                <CardContent className="p-6 space-y-6">
                  {/* Points list */}
                  <div className="space-y-3.5">
                    {Object.keys(category.points).map((pointKey) => {
                      const point = category.points[pointKey];
                      return (
                        <div key={pointKey} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="font-semibold text-sm text-foreground">{point.title}</h4>
                            <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{point.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recommendations */}
                  <div className="p-4 rounded-xl bg-muted/30 border border-border/60 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-foreground uppercase tracking-wider">
                      <AlertCircle className="h-3.5 w-3.5 text-primary" />
                      <span>{category.recommendations.title}</span>
                    </div>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {Object.keys(category.recommendations)
                        .filter((key) => key.startsWith('r'))
                        .map((recKey) => (
                          <li key={recKey} className="flex items-start gap-2">
                            <span className="text-primary font-bold">•</span>
                            <span>{category.recommendations[recKey]}</span>
                          </li>
                        ))}
                    </ul>
                  </div>
                </CardContent>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

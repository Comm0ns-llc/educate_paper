"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PaperWithRelations } from "@/types";
import {
  getCategoryLabel,
  getDifficultyLabel,
  getImportanceLabel,
} from "@/data/mockData";
import {
  Swords,
  Shield,
  Sparkles,
  BookOpen,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

interface PaperDetailModalProps {
  paper: PaperWithRelations | null;
  open: boolean;
  onClose: () => void;
}

export function PaperDetailModal({
  paper,
  open,
  onClose,
}: PaperDetailModalProps) {
  if (!paper) return null;

  const importanceIcons = {
    essential: <Swords className="h-4 w-4 text-rose-400" />,
    helpful: <Shield className="h-4 w-4 text-amber-400" />,
    bonus: <Sparkles className="h-4 w-4 text-emerald-400" />,
  };

  const importanceColors = {
    essential: "border-rose-500/30 bg-rose-500/10",
    helpful: "border-amber-500/30 bg-amber-500/10",
    bonus: "border-emerald-500/30 bg-emerald-500/10",
  };

  const sortedRelations = [...paper.relations].sort((a, b) => {
    const order = { essential: 0, helpful: 1, bonus: 2 };
    return order[a.importance] - order[b.importance];
  });

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] p-0 bg-background border-border/50">
        <ScrollArea className="max-h-[90vh]">
          <div className="p-6 space-y-6">
            {/* ヘッダー */}
            <DialogHeader className="space-y-4">
              <div className="flex items-start gap-4">
                <span className="text-5xl">{paper.emoji}</span>
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap gap-2">
                    <Badge
                      variant="outline"
                      className="bg-primary/20 text-primary border-primary/30"
                    >
                      {getCategoryLabel(paper.category)}
                    </Badge>
                    <Badge variant="outline">
                      {getDifficultyLabel(paper.difficulty)}
                    </Badge>
                  </div>
                  <DialogTitle className="text-xl font-bold leading-tight">
                    {paper.title}
                  </DialogTitle>
                </div>
              </div>
            </DialogHeader>

            {/* サマリー */}
            <div className="bg-secondary/50 rounded-lg p-4 border border-border/50">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {paper.summary}
              </p>
            </div>

            {/* 詳細解説 */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">ポップな解説</h3>
              </div>
              <div className="prose prose-sm prose-invert max-w-none">
                {paper.detailedExplanation.split("\n").map((paragraph, i) => {
                  if (!paragraph.trim()) return null;
                  if (paragraph.startsWith("**") && paragraph.endsWith("**")) {
                    return (
                      <h4
                        key={i}
                        className="text-primary font-semibold mt-4 mb-2"
                      >
                        {paragraph.replace(/\*\*/g, "")}
                      </h4>
                    );
                  }
                  return (
                    <p
                      key={i}
                      className="text-muted-foreground leading-relaxed mb-2"
                    >
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </div>

            {/* 攻略に必要な装備 */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">攻略に必要な装備（単元）</h3>
              </div>

              {/* 凡例 */}
              <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Swords className="h-3.5 w-3.5 text-rose-400" />
                  <span>必須</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="h-3.5 w-3.5 text-amber-400" />
                  <span>あると便利</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                  <span>発展</span>
                </div>
              </div>

              {/* 単元リスト */}
              <div className="space-y-3">
                {sortedRelations.map(({ unit, whyItMatters, importance }) => (
                  <div
                    key={unit.id}
                    className={`rounded-lg border p-4 space-y-3 ${importanceColors[importance]}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {importanceIcons[importance]}
                        <div>
                          <div className="font-medium">
                            {unit.subject}・{unit.unitName}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            高校{unit.grade}年
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {getImportanceLabel(importance)}
                      </Badge>
                    </div>
                    <div className="flex gap-2 text-sm text-muted-foreground">
                      <ChevronRight className="h-4 w-4 mt-0.5 flex-shrink-0 text-primary" />
                      <p>{whyItMatters}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { PaperWithRelations } from "@/types";
import {
  getCategoryLabel,
  getDifficultyLabel,
} from "@/data/mockData";
import { Sparkles, BookOpen } from "lucide-react";

interface PaperCardProps {
  paper: PaperWithRelations;
  onClick: () => void;
}

export function PaperCard({ paper, onClick }: PaperCardProps) {
  // 重要度でソートして上位3つの単元を表示（配列をコピーしてからソート）
  const topUnits = [...paper.relations]
    .sort((a, b) => {
      const order = { essential: 0, helpful: 1, bonus: 2 };
      return order[a.importance] - order[b.importance];
    })
    .slice(0, 3);

  const difficultyColors = {
    beginner: "bg-emerald-500/30 text-emerald-300 border-emerald-500/50",
    intermediate: "bg-amber-500/30 text-amber-300 border-amber-500/50",
    advanced: "bg-rose-500/30 text-rose-300 border-rose-500/50",
  };

  const categoryColors: Record<string, string> = {
    physics: "bg-blue-500/30 text-blue-300 border-blue-500/50",
    biology: "bg-green-500/30 text-green-300 border-green-500/50",
    chemistry: "bg-purple-500/30 text-purple-300 border-purple-500/50",
    mathematics: "bg-orange-500/30 text-orange-300 border-orange-500/50",
    "computer-science": "bg-cyan-500/30 text-cyan-300 border-cyan-500/50",
    psychology: "bg-pink-500/30 text-pink-300 border-pink-500/50",
    linguistics: "bg-indigo-500/30 text-indigo-300 border-indigo-500/50",
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 h-[380px]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        {paper.imageUrl ? (
          <Image
            src={paper.imageUrl}
            alt={paper.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary" />
        )}
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-5">
        {/* Top: Badges */}
        <div className="flex justify-between items-start">
          <Badge
            variant="outline"
            className={`${categoryColors[paper.category]} backdrop-blur-sm`}
          >
            {getCategoryLabel(paper.category)}
          </Badge>
          <Badge
            variant="outline"
            className={`${difficultyColors[paper.difficulty]} backdrop-blur-sm`}
          >
            {getDifficultyLabel(paper.difficulty)}
          </Badge>
        </div>

        {/* Bottom: Title & Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold leading-tight text-white group-hover:text-primary transition-colors duration-300">
            {paper.title}
          </h3>

          <p className="text-sm text-gray-300 line-clamp-2">
            {paper.summary}
          </p>

          {/* 必要な単元タグ */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <BookOpen className="h-3.5 w-3.5" />
              <span>攻略に必要な装備</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topUnits.map(({ unit, importance }) => (
                <Badge
                  key={unit.id}
                  variant="secondary"
                  className={`text-xs backdrop-blur-sm ${
                    importance === "essential"
                      ? "bg-primary/30 text-primary-foreground border border-primary/50"
                      : "bg-white/10 text-gray-300 border border-white/20"
                  }`}
                >
                  {unit.subject}
                </Badge>
              ))}
              {paper.relations.length > 3 && (
                <Badge variant="secondary" className="text-xs bg-white/10 text-gray-300 border border-white/20 backdrop-blur-sm">
                  +{paper.relations.length - 3}
                </Badge>
              )}
            </div>
          </div>

          {/* ホバー時のアクション */}
          <div className="flex items-center gap-2 text-xs text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <Sparkles className="h-3.5 w-3.5" />
            <span>詳細を見る</span>
          </div>
        </div>
      </div>
    </div>
  );
}

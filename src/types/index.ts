// 論文の難易度レベル
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

// 論文のカテゴリ
export type PaperCategory =
  | "physics"
  | "biology"
  | "chemistry"
  | "mathematics"
  | "computer-science"
  | "psychology"
  | "linguistics";

// 教科
export type Subject =
  | "数学I"
  | "数学II"
  | "数学A"
  | "数学B"
  | "数学III"
  | "物理基礎"
  | "物理"
  | "化学基礎"
  | "化学"
  | "生物基礎"
  | "生物"
  | "情報I"
  | "英語"
  | "国語"
  | "古文"
  | "漢文";

// 学年
export type GradeLevel = 1 | 2 | 3;

// 論文情報
export interface Paper {
  id: string;
  title: string;
  emoji: string;
  summary: string;
  detailedExplanation: string;
  difficulty: DifficultyLevel;
  category: PaperCategory;
  imageUrl?: string;
}

// 学習単元
export interface Unit {
  id: string;
  subject: Subject;
  unitName: string;
  grade: GradeLevel;
  description: string;
}

// 論文と単元の関係
export interface Relation {
  paperId: string;
  unitId: string;
  whyItMatters: string;
  importance: "essential" | "helpful" | "bonus";
}

// 表示用の拡張された論文データ
export interface PaperWithRelations extends Paper {
  relations: (Relation & { unit: Unit })[];
}

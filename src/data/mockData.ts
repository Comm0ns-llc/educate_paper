import { Paper, Unit, Relation } from "@/types";

// ===================
// 論文データ
// ===================
export const papers: Paper[] = [
  {
    id: "paper-1",
    title: "猫はなぜ箱に入ると液体になるのか？",
    emoji: "🐱",
    imageUrl: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&q=80",
    summary:
      "猫が狭い箱に収まる能力を流体力学の観点から分析。2017年イグノーベル賞受賞の研究をベースに、猫の「流動性」について科学的に考察。",
    detailedExplanation: `
猫は固体？液体？この問いに真剣に取り組んだ研究者がいます。

フランスの物理学者マーク・アントワーヌ・ファルダン氏は、「猫は液体か？」という論文で2017年イグノーベル賞（物理学賞）を受賞しました。

**流体の定義**とは「容器の形に合わせて変形する物質」のこと。猫が花瓶や小さな箱にピッタリ収まる様子は、まさにこの定義に当てはまります！

この研究では「レオロジー（流動学）」という学問を使って、猫の変形能力を真面目に分析。猫は固体と液体の中間的な性質を持つ「粘弾性体」として振る舞うことが示されました。

一見ふざけた研究に見えますが、実は「物質の状態をどう定義するか」という物理学の根本的な問いに切り込んでいるんです！
    `,
    difficulty: "beginner",
    category: "physics",
  },
  {
    id: "paper-2",
    title: "ChatGPTはどうやって言葉を理解している？",
    emoji: "🤖",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    summary:
      "大規模言語モデル（LLM）の仕組みをわかりやすく解説。Transformerアーキテクチャと自己注意機構がAIに「文脈を読む力」を与えた革命的発見。",
    detailedExplanation: `
ChatGPTやGeminiなどのAIは、どうやって人間の言葉を理解しているのでしょうか？

その秘密は「Transformer」というアーキテクチャにあります。2017年にGoogleの研究者が発表した論文「Attention Is All You Need」で提案されたこの技術が、現在のAI革命の火付け役となりました。

**キーポイントは「自己注意機構（Self-Attention）」**

従来のAIは文章を「順番に」読んでいましたが、Transformerは文章全体を「同時に」見渡せます。これにより、「それ」が何を指しているか、文脈から判断できるようになりました。

この仕組みの根底にあるのは、実は**行列の計算**と**確率・統計**です。AIが「次にくる単語」を予測するとき、膨大な行列演算と確率計算が行われています。

高校で学ぶベクトルや行列、確率の知識が、最先端AIの基盤になっているんです！
    `,
    difficulty: "intermediate",
    category: "computer-science",
  },
  {
    id: "paper-3",
    title: "なぜ「青春」は青いのか？ — 言語と色彩認知",
    emoji: "🎨",
    imageUrl: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80",
    summary:
      "言語が色の知覚に与える影響を研究。日本語の「青信号」が実際は緑なのに青と呼ばれる理由から、言語と認知の深い関係を探る。",
    detailedExplanation: `
「青信号」って、よく見ると緑色ですよね？でも日本人は「青」と呼びます。なぜでしょう？

これは**サピア=ウォーフ仮説**という言語学の重要なテーマに関わります。「使う言語が、世界の見え方に影響を与える」という考え方です。

古代日本語では、青と緑の区別が曖昧でした。「青々とした緑」「青りんご」という表現が残っているのはその名残です。

**興味深い研究結果**

ロシア語には「薄い青（goluboy）」と「濃い青（siniy）」を区別する別々の単語があります。研究によると、ロシア語話者は英語話者よりも、これらの青の違いを素早く識別できることがわかりました！

つまり、言語は単なるコミュニケーションツールではなく、**私たちの知覚そのものを形作っている**可能性があるのです。

古文で学ぶ古語の意味変化は、人間の認知の変化を映し出す鏡なんです！
    `,
    difficulty: "intermediate",
    category: "linguistics",
  },
  {
    id: "paper-4",
    title: "ハチの巣はなぜ六角形？自然界の最適設計",
    emoji: "🐝",
    imageUrl: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800&q=80",
    summary:
      "ミツバチの巣が正六角形である理由を数学的に証明。最小の材料で最大の空間を作る「ハニカム予想」が2000年についに解決された。",
    detailedExplanation: `
ミツバチの巣が六角形なのは偶然ではありません。これは**数学的に証明された最適解**なんです！

紀元前36年、古代ローマの学者マルクス・テレンティウス・ウァロは「ハチは幾何学者である」と記しました。平面を同じ形で隙間なく敷き詰める（平面充填）とき、同じ面積なら正六角形が最も周の長さが短いのです。

**ハニカム予想の証明**

この「六角形が最適」という予想は、なんと2000年以上も未解決でした。1999年にトーマス・ヘイルズがついに厳密な数学的証明に成功！

ポイントは**三角関数**と**微分**を使った最適化です。

「ある条件下で、どんな形が最も効率的か？」という問題は、工学・建築・材料科学など様々な分野で使われています。航空機の構造にもハニカム構造が使われているんですよ！

自然が何億年もかけて見つけた最適解を、数学は美しく説明してくれます。
    `,
    difficulty: "advanced",
    category: "mathematics",
  },
  {
    id: "paper-5",
    title: "コーヒーのシミはなぜリング状？日常に潜む物理",
    emoji: "☕",
    imageUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
    summary:
      "こぼれたコーヒーが乾くとリング状の跡が残る「コーヒーリング効果」を解明。1997年発表のこの研究は、インクジェット印刷の改良にも貢献。",
    detailedExplanation: `
コーヒーをこぼして乾かすと、なぜ輪っか状のシミになるのでしょう？

この「コーヒーリング効果」は、1997年にシカゴ大学の研究チームが科学誌「Nature」で発表した研究で解明されました。

**メカニズム**

1. コーヒーの液滴は端（接触線）で固定されています
2. 水分は液滴全体から蒸発しますが、端の方が蒸発が速い
3. 蒸発した水を補うため、中心から端に向かって液体が流れる
4. この流れがコーヒー粒子を端に運び、リングができる

これは**毛細管現象**と**流体力学**、そして**蒸発**という物理・化学の基礎が絡み合った現象です。

**実用的な応用**

この研究は、インクジェットプリンターの印刷品質向上に貢献しました。インクが紙の上で均一に広がらないと、印刷がムラになってしまうからです。

日常の「なぜ？」が、最先端技術につながる。これこそ科学の醍醐味です！
    `,
    difficulty: "beginner",
    category: "physics",
  },
];

// ===================
// 学習単元データ
// ===================
export const units: Unit[] = [
  // 物理
  {
    id: "unit-phys-1",
    subject: "物理基礎",
    unitName: "物質の三態と状態変化",
    grade: 1,
    description: "固体・液体・気体の性質と、状態変化のメカニズムを学ぶ",
  },
  {
    id: "unit-phys-2",
    subject: "物理",
    unitName: "流体の性質",
    grade: 2,
    description: "流体の圧力、浮力、流れの基本法則を学ぶ",
  },
  {
    id: "unit-phys-3",
    subject: "物理基礎",
    unitName: "熱と温度",
    grade: 1,
    description: "熱エネルギー、熱伝導、熱平衡について学ぶ",
  },
  // 数学
  {
    id: "unit-math-1",
    subject: "数学B",
    unitName: "ベクトル",
    grade: 2,
    description: "ベクトルの基本演算、内積、空間ベクトルを学ぶ",
  },
  {
    id: "unit-math-2",
    subject: "数学B",
    unitName: "確率分布と統計的な推測",
    grade: 2,
    description: "確率変数、確率分布、正規分布、統計的推測を学ぶ",
  },
  {
    id: "unit-math-3",
    subject: "数学II",
    unitName: "三角関数",
    grade: 2,
    description: "三角関数のグラフ、性質、加法定理を学ぶ",
  },
  {
    id: "unit-math-4",
    subject: "数学III",
    unitName: "微分法",
    grade: 3,
    description: "導関数、微分の計算、最大・最小問題を学ぶ",
  },
  {
    id: "unit-math-5",
    subject: "数学A",
    unitName: "図形の性質",
    grade: 1,
    description: "三角形・円の性質、空間図形について学ぶ",
  },
  // 情報
  {
    id: "unit-info-1",
    subject: "情報I",
    unitName: "プログラミング",
    grade: 1,
    description: "アルゴリズムの基礎、プログラミング的思考を学ぶ",
  },
  {
    id: "unit-info-2",
    subject: "情報I",
    unitName: "データの活用",
    grade: 1,
    description: "データ分析、統計処理、情報の可視化を学ぶ",
  },
  // 国語・古文
  {
    id: "unit-jpn-1",
    subject: "古文",
    unitName: "古語の意味変化",
    grade: 2,
    description: "時代による言葉の意味の変遷を学ぶ",
  },
  {
    id: "unit-jpn-2",
    subject: "国語",
    unitName: "評論文読解",
    grade: 2,
    description: "論理的文章の構造把握、要約、批評的読解を学ぶ",
  },
  // 英語
  {
    id: "unit-eng-1",
    subject: "英語",
    unitName: "科学英語読解",
    grade: 2,
    description: "科学論文や記事の英文読解スキルを身につける",
  },
  // 化学
  {
    id: "unit-chem-1",
    subject: "化学基礎",
    unitName: "溶液の性質",
    grade: 1,
    description: "溶解、濃度、コロイド溶液について学ぶ",
  },
  {
    id: "unit-chem-2",
    subject: "化学",
    unitName: "化学反応の速さ",
    grade: 2,
    description: "反応速度、触媒、化学平衡を学ぶ",
  },
];

// ===================
// 論文と単元の関係データ
// ===================
export const relations: Relation[] = [
  // Paper 1: 猫と液体
  {
    paperId: "paper-1",
    unitId: "unit-phys-1",
    whyItMatters:
      "「液体とは何か」を理解するには、まず物質の三態（固体・液体・気体）の定義を知る必要があります。猫が「液体的」かどうかを議論するには、この基礎知識が必須！",
    importance: "essential",
  },
  {
    paperId: "paper-1",
    unitId: "unit-phys-2",
    whyItMatters:
      "流体力学は「流れる物質」の振る舞いを研究する学問。猫の「流動性」を科学的に分析するための理論的基盤となります。",
    importance: "essential",
  },
  {
    paperId: "paper-1",
    unitId: "unit-eng-1",
    whyItMatters:
      "実際の論文は英語で書かれています。科学英語の読解力があれば、原論文を直接読んで理解を深められます。",
    importance: "helpful",
  },

  // Paper 2: ChatGPT
  {
    paperId: "paper-2",
    unitId: "unit-math-1",
    whyItMatters:
      "AIの内部では、単語が「ベクトル」として表現されています。ベクトルの足し算や内積の概念が、AIが言葉の「意味」を計算する基盤になっています。",
    importance: "essential",
  },
  {
    paperId: "paper-2",
    unitId: "unit-math-2",
    whyItMatters:
      "AIが「次の単語を予測」するとき、確率分布を使います。正規分布やベイズ統計の知識があると、AIの予測メカニズムが理解できます。",
    importance: "essential",
  },
  {
    paperId: "paper-2",
    unitId: "unit-info-1",
    whyItMatters:
      "Transformerの仕組みを理解するには、プログラミング的思考が必要です。「条件分岐」「繰り返し」「関数」の概念がAIアーキテクチャの理解を助けます。",
    importance: "essential",
  },
  {
    paperId: "paper-2",
    unitId: "unit-info-2",
    whyItMatters:
      "AIは大量のデータから学習します。データの前処理、特徴量抽出、評価指標の知識が、AIの学習プロセスの理解に役立ちます。",
    importance: "helpful",
  },

  // Paper 3: 青と緑
  {
    paperId: "paper-3",
    unitId: "unit-jpn-1",
    whyItMatters:
      "「青」と「緑」の区別が曖昧だった古代日本語の例は、言葉の意味変化の典型例。古文で学ぶ語彙の変遷が、言語と認知の関係を考えるヒントになります。",
    importance: "essential",
  },
  {
    paperId: "paper-3",
    unitId: "unit-jpn-2",
    whyItMatters:
      "サピア=ウォーフ仮説のような抽象的な概念を理解するには、評論文を読み解く力が必要です。論理的な文章構造を把握する訓練が活きてきます。",
    importance: "helpful",
  },
  {
    paperId: "paper-3",
    unitId: "unit-eng-1",
    whyItMatters:
      "言語学の最新研究は英語で発表されています。ロシア語話者の色彩認知実験など、原論文を読めばより深い理解が得られます。",
    importance: "helpful",
  },

  // Paper 4: ハチの巣
  {
    paperId: "paper-4",
    unitId: "unit-math-3",
    whyItMatters:
      "正六角形の角度（120°）や、平面充填の条件を理解するには三角関数が必要です。sin, cos を使った角度計算が証明の基礎となります。",
    importance: "essential",
  },
  {
    paperId: "paper-4",
    unitId: "unit-math-4",
    whyItMatters:
      "「最小の材料で最大の空間」を求めるのは最適化問題。微分を使って「極値」を求める技術が、ハニカム予想の証明に不可欠です。",
    importance: "essential",
  },
  {
    paperId: "paper-4",
    unitId: "unit-math-5",
    whyItMatters:
      "平面を図形で敷き詰める「テセレーション」は図形の性質の応用。正多角形の内角の性質を知っていると、なぜ六角形が選ばれるか直感的に理解できます。",
    importance: "essential",
  },

  // Paper 5: コーヒーリング
  {
    paperId: "paper-5",
    unitId: "unit-phys-3",
    whyItMatters:
      "コーヒーリング効果の原因は「蒸発」。蒸発は熱エネルギーの移動であり、熱と温度の基礎知識がメカニズム理解の出発点です。",
    importance: "essential",
  },
  {
    paperId: "paper-5",
    unitId: "unit-phys-2",
    whyItMatters:
      "液体内部の流れ（対流）がコーヒー粒子を運びます。流体の性質、特に毛細管現象の理解が現象の説明に必要です。",
    importance: "essential",
  },
  {
    paperId: "paper-5",
    unitId: "unit-chem-1",
    whyItMatters:
      "コーヒーは水に溶けた物質と、溶けていない微粒子（コロイド）の混合物。溶液の性質を知ると、なぜシミができるか化学的に理解できます。",
    importance: "helpful",
  },
  {
    paperId: "paper-5",
    unitId: "unit-chem-2",
    whyItMatters:
      "蒸発速度は温度や表面積に依存します。反応速度の考え方を応用すると、リング形成のダイナミクスが理解できます。",
    importance: "bonus",
  },
];

// ===================
// ヘルパー関数
// ===================
export function getPaperWithRelations(paperId: string) {
  const paper = papers.find((p) => p.id === paperId);
  if (!paper) return null;

  const paperRelations = relations
    .filter((r) => r.paperId === paperId)
    .map((r) => {
      const unit = units.find((u) => u.id === r.unitId);
      return { ...r, unit: unit! };
    })
    .filter((r) => r.unit);

  return { ...paper, relations: paperRelations };
}

export function getAllPapersWithRelations() {
  return papers.map((paper) => getPaperWithRelations(paper.id)!);
}

export function searchPapers(query: string) {
  const lowerQuery = query.toLowerCase();
  return papers.filter(
    (paper) =>
      paper.title.toLowerCase().includes(lowerQuery) ||
      paper.summary.toLowerCase().includes(lowerQuery)
  );
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    physics: "物理学",
    biology: "生物学",
    chemistry: "化学",
    mathematics: "数学",
    "computer-science": "情報科学",
    psychology: "心理学",
    linguistics: "言語学",
  };
  return labels[category] || category;
}

export function getDifficultyLabel(difficulty: string): string {
  const labels: Record<string, string> = {
    beginner: "入門",
    intermediate: "標準",
    advanced: "発展",
  };
  return labels[difficulty] || difficulty;
}

export function getImportanceLabel(importance: string): string {
  const labels: Record<string, string> = {
    essential: "必須",
    helpful: "あると便利",
    bonus: "発展",
  };
  return labels[importance] || importance;
}

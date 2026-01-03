"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { SearchBar } from "@/components/SearchBar";
import { PaperCard } from "@/components/PaperCard";
import { PaperDetailModal } from "@/components/PaperDetailModal";
import { getAllPapersWithRelations } from "@/data/mockData";
import { PaperWithRelations } from "@/types";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPaper, setSelectedPaper] = useState<PaperWithRelations | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const allPapers = useMemo(() => getAllPapersWithRelations(), []);

  const filteredPapers = useMemo(() => {
    if (!searchQuery.trim()) return allPapers;

    const query = searchQuery.toLowerCase();
    return allPapers.filter(
      (paper) =>
        paper.title.toLowerCase().includes(query) ||
        paper.summary.toLowerCase().includes(query) ||
        paper.relations.some(
          (r) =>
            r.unit.subject.toLowerCase().includes(query) ||
            r.unit.unitName.toLowerCase().includes(query)
        )
    );
  }, [searchQuery, allPapers]);

  const handlePaperClick = (paper: PaperWithRelations) => {
    setSelectedPaper(paper);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPaper(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section with Search */}
        <HeroSection>
          <div className="pt-8">
            <SearchBar onSearch={setSearchQuery} />
          </div>
        </HeroSection>

        {/* Paper Grid Section */}
        <section className="container mx-auto px-4 py-16">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">面白い論文たち</h2>
              <p className="text-muted-foreground mt-1">
                {filteredPapers.length}件の論文が見つかりました
              </p>
            </div>
          </div>

          {/* Grid */}
          {filteredPapers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPapers.map((paper) => (
                <PaperCard
                  key={paper.id}
                  paper={paper}
                  onClick={() => handlePaperClick(paper)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                「{searchQuery}」に一致する論文は見つかりませんでした
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                別のキーワードで検索してみてください
              </p>
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Detail Modal */}
      <PaperDetailModal
        paper={selectedPaper}
        open={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

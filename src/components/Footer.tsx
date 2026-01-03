"use client";

import { Sparkles, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* ブランド */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">Connect-The-Dots</span>
            </div>
            <p className="text-sm text-muted-foreground">
              君の教科書は、最先端につながっている。
            </p>
          </div>

          {/* リンク1 */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">探索する</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  論文一覧
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  単元マップ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  カテゴリ別
                </a>
              </li>
            </ul>
          </div>

          {/* リンク2 */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">リソース</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  使い方ガイド
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  よくある質問
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  お問い合わせ
                </a>
              </li>
            </ul>
          </div>

          {/* SNS */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm">フォローする</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 Connect-The-Dots. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Made with ❤️ for curious students
          </p>
        </div>
      </div>
    </footer>
  );
}

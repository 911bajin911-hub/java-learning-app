"use client";

import { Section } from "@/types/lesson";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

interface LessonContentProps {
  sections: Section[];
  readSections: string[];
  onMarkRead: (sectionId: string) => void;
}

export default function LessonContent({ sections, readSections, onMarkRead }: LessonContentProps) {
  return (
    <div className="space-y-6 md:space-y-8">
      {sections.map((section) => {
        const isRead = readSections.includes(section.id);
        return (
          <div key={section.id} id={section.id} className="scroll-mt-20">
            <div className="flex items-center justify-between gap-2 mb-3 md:mb-4">
              <h2 className="text-lg md:text-xl font-bold">{section.title}</h2>
              <Button
                variant={isRead ? "default" : "outline"}
                size="sm"
                onClick={() => onMarkRead(section.id)}
                className="shrink-0"
              >
                {isRead ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-1" /> 読了
                  </>
                ) : (
                  <>
                    <Circle className="h-4 w-4 mr-1" /> 読了にする
                  </>
                )}
              </Button>
            </div>
            <div className="prose prose-zinc prose-sm sm:prose-base max-w-none dark:prose-invert">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || "");
                    const codeStr = String(children).replace(/\n$/, "");
                    if (match) {
                      return <CodeBlock code={codeStr} language={match[1]} />;
                    }
                    // 改行を含む場合はコードブロックとして表示（言語指定なしの```ブロック）
                    if (codeStr.includes("\n")) {
                      return <CodeBlock code={codeStr} language="text" />;
                    }
                    return (
                      <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                        {children}
                      </code>
                    );
                  },
                  pre({ children }) {
                    return <>{children}</>;
                  },
                }}
              >
                {section.content}
              </ReactMarkdown>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Download, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NDAFormData, generateCoverPage, generateFullDocument, STANDARD_TERMS } from "@/lib/nda-template";

interface NDAPreviewProps {
  data: NDAFormData;
}

export function NDAPreview({ data }: NDAPreviewProps) {
  const [showStandardTerms, setShowStandardTerms] = useState(false);

  const coverPageMarkdown = generateCoverPage(data);

  function handleDownload() {
    const content = generateFullDocument(data);
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Mutual-NDA.md";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-muted-foreground">
          Live preview — updates as you type
        </p>
        <Button onClick={handleDownload} size="sm" className="gap-1.5">
          <Download className="h-3.5 w-3.5" />
          Download .md
        </Button>
      </div>

      {/* Document */}
      <div className="flex-1 overflow-auto rounded-xl border bg-white shadow-sm">
        <div className="p-8 max-w-3xl mx-auto document-preview">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {coverPageMarkdown}
          </ReactMarkdown>

          {/* Standard Terms toggle */}
          <div className="mt-8">
            <button
              onClick={() => setShowStandardTerms((v) => !v)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-full border rounded-md px-4 py-2 bg-slate-50 hover:bg-slate-100"
            >
              {showStandardTerms ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
              {showStandardTerms ? "Hide" : "Show"} Standard Terms
              <span className="ml-auto text-xs text-muted-foreground">
                Included in download
              </span>
            </button>

            {showStandardTerms && (
              <div className="mt-4 border-t pt-4">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {STANDARD_TERMS}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

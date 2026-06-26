"use client";

import { useState } from "react";
import { NDAForm } from "@/components/nda-form";
import { NDAPreview } from "@/components/nda-preview";
import { defaultFormData, NDAFormData } from "@/lib/nda-template";

export default function Home() {
  const [formData, setFormData] = useState<NDAFormData>(defaultFormData);

  function handleChange(updated: Partial<NDAFormData>) {
    setFormData((prev) => ({ ...prev, ...updated }));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 min-h-[calc(100vh-10rem)]">
      {/* Form column */}
      <div className="overflow-auto">
        <h2 className="text-base font-semibold text-slate-700 mb-3">
          Fill in Details
        </h2>
        <NDAForm data={formData} onChange={handleChange} />
      </div>

      {/* Preview column */}
      <div className="lg:sticky lg:top-6 lg:self-start lg:max-h-[calc(100vh-8rem)] flex flex-col">
        <h2 className="text-base font-semibold text-slate-700 mb-3">
          Document Preview
        </h2>
        <div className="flex-1 overflow-hidden">
          <NDAPreview data={formData} />
        </div>
      </div>
    </div>
  );
}

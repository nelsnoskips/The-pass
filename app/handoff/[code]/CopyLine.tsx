"use client";

import { useState } from "react";

export function CopyLine({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy that line");
  return (
    <button
      className="ho-b"
      type="button"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setLabel("Copied");
        } catch {
          setLabel("Select the line above to copy it");
        }
      }}
    >
      {label}
    </button>
  );
}

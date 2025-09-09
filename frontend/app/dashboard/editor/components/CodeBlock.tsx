"use client";

import { BlockData } from "../types";
import { classForBlock } from "../utils";
import * as React from "react";

export default function CodeBlock({ block, onChange }: {
  block: BlockData;
  onChange: (text: string) => void;
}) {
  const ref = React.useRef<HTMLPreElement | null>(null);

  return (
    <pre
      ref={ref}
      className={[classForBlock("code"), "overflow-auto max-h-[50vh]"].join(" ")}
      contentEditable
      suppressContentEditableWarning
      onInput={(e) => onChange((e.target as HTMLElement).innerText)}
      onKeyDown={(e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          document.execCommand("insertText", false, "  ");
        }
      }}
      data-block-id={block.id}
      spellCheck={false}
    >
      {block.text || ""}
    </pre>
  );
}

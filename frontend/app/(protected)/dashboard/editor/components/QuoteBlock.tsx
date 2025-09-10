"use client";
import { classForBlock } from "../utils";

export default function QuoteBlock({ text, onChange }: {
  text: string | undefined;
  onChange: (text: string) => void;
}) {
  return (
    <div
      className={classForBlock("quote")}
      contentEditable
      suppressContentEditableWarning
      onInput={(e) => onChange((e.target as HTMLElement).innerText)}
    >
      {text || ""}
    </div>
  );
}

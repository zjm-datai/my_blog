"use client";

import * as React from "react";
import { Command, CommandList, CommandItem, CommandGroup, CommandInput, CommandEmpty } from "@/components/ui/command";
import { useEditor } from "../EditorProvider";
import { BlockType } from "../types";

const items: { label: string; type: BlockType }[] = [
  { label: "段落", type: "paragraph" },
  { label: "标题 1", type: "heading1" },
  { label: "标题 2", type: "heading2" },
  { label: "标题 3", type: "heading3" },
  { label: "引用", type: "quote" },
  { label: "待办", type: "checkbox" },
  { label: "代码块", type: "code" },
  { label: "分割线", type: "divider" },
];

export default function SlashMenu({
  anchorId,
  onClose,
  position,
}: {
  anchorId: string | null;
  onClose: () => void;
  position: { x: number; y: number } | null;
}) {
  const { dispatch } = useEditor();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!anchorId || !position) return null;

  return (
    <div
      className="fixed z-30 w-72 overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg"
      style={{ left: position.x, top: position.y }}
    >
      <Command shouldFilter>
        <CommandInput placeholder="输入以筛选…" />
        <CommandList>
          <CommandEmpty>无匹配项</CommandEmpty>
          <CommandGroup heading="插入/转换">
            {items.map((it) => (
              <CommandItem
                key={it.type}
                value={`${it.label} ${it.type}`}
                onSelect={() => {
                  dispatch({ type: "transform", id: anchorId, to: it.type });
                  if (it.type === "divider") {
                    dispatch({ type: "insertBelow", id: anchorId });
                  }
                  onClose();
                }}
              >
                {it.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

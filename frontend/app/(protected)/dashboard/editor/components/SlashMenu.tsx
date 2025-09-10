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
  const [menuRef, setMenuRef] = React.useState<HTMLDivElement | null>(null);

  // 点击外部关闭菜单
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef && !menuRef.contains(event.target as Node)) {
        onClose();
      }
    };

    // 键盘ESC关闭
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!anchorId || !position) return null;

  return (
    <div
      ref={setMenuRef}
      className="fixed z-50 w-72 overflow-hidden rounded-md border bg-white text-gray-800 shadow-lg pointer-events-auto"
      style={{ 
        left: position.x, 
        top: position.y,
        // 防止菜单超出视口
        maxWidth: 'calc(100vw - 20px)',
      }}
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
                className="hover:bg-gray-200 rounded-none"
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

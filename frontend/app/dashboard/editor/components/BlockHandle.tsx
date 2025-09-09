"use client";

import { useRef } from "react";
import { GripVertical } from "lucide-react";
import { useEditor } from "../EditorProvider";

export default function BlockHandle({ index }: { index: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { dispatch } = useEditor();

  return (
    <div
      ref={ref}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", String(index));
        e.dataTransfer.effectAllowed = "move";
        // 自定义拖拽影像（更稳定）
        const img = document.createElement("canvas");
        img.width = img.height = 1;
        e.dataTransfer.setDragImage(img, 0, 0);
      }}
      onDragOver={(e) => e.preventDefault()}
      className="cursor-grab rounded p-1 text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground active:cursor-grabbing"
      aria-label="Drag to reorder"
    >
      <GripVertical className="h-4 w-4" />
    </div>
  );
}

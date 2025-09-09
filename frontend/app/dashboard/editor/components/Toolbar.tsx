"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Link, Bold, Italic, Code } from "lucide-react";

function applyInline(cmd: "bold" | "italic" | "insertText" | "createLink", value?: string) {
  if (cmd === "insertText" && value) return document.execCommand("insertText", false, value);
  if (cmd === "createLink" && value) return document.execCommand("createLink", false, value);
  document.execCommand(cmd);
}

export default function Toolbar() {
  const [visible, setVisible] = React.useState(false);
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const update = () => {
      const sel = window.getSelection();
      const active = !!sel && !sel.isCollapsed;
      setVisible(active);
      if (active && sel) {
        const r = sel.getRangeAt(0).getBoundingClientRect();
        setPos({ x: r.left + r.width / 2, y: r.top - 8 });
      }
    };
    document.addEventListener("selectionchange", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      document.removeEventListener("selectionchange", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  if (!visible || !pos) return null;

  return (
    <div
      className="fixed z-40 -translate-x-1/2 -translate-y-full rounded-md border bg-background/95 p-1 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-background/70"
      style={{ left: pos.x, top: pos.y }}
    >
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={() => applyInline("bold")} aria-label="Bold">
          <Bold className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => applyInline("italic")} aria-label="Italic">
          <Italic className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => applyInline("insertText", "`")} aria-label="Inline code">
          <Code className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Insert link"
          onClick={() => {
            const url = prompt("输入链接地址");
            if (url) applyInline("createLink", url);
          }}
        >
          <Link className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import EditorProvider, { useEditor } from "./EditorProvider";
import Block from "./components/Block";
import Toolbar from "./components/Toolbar";
import BlockHandle from "./components/BlockHandle";
import SlashMenu from "./components/SlashMenu";
import { badgeForBlock, nanoid, setCaretAt } from "./utils";

function EditorInner() {
  const { state, dispatch } = useEditor();
  const [slashFor, setSlashFor] = React.useState<{ id: string; pos: { x: number; y: number } } | null>(null);

  // 拖放预览线
  const [dragPreview, setDragPreview] = React.useState<{ index: number; where: "before" | "after" } | null>(null);

  React.useEffect(() => {
    const handler = (e: any) => {
      const { id, to } = e.detail;
      dispatch({ type: "transform", id, to });
    };
    window.addEventListener("transform-block", handler);
    return () => window.removeEventListener("transform-block", handler);
  }, [dispatch]);

  const pendingFocus = React.useRef<{ id: string; offset: number } | null>(null);
  React.useEffect(() => {
    const req = pendingFocus.current;
    if (!req) return;
    const el = document.querySelector<HTMLElement>(`[data-block-id="${req.id}"]`);
    if (el) { el.focus(); setCaretAt(el, req.offset); }
    pendingFocus.current = null;
  });

  const focusAt = (idx: number, atEnd: boolean) => {
    const b = state.blocks[idx]; if (!b) return;
    const el = document.querySelector<HTMLElement>(`[data-block-id="${b.id}"]`); if (!el) return;
    el.focus(); requestAnimationFrame(() => setCaretAt(el, atEnd ? (el.innerText || "").length : 0));
  };

  // Drop 执行
  const performDrop = (from: number, overIndex: number, where: "before" | "after") => {
    let to = where === "before" ? overIndex : overIndex + 1;
    // 拖下方且来自上方，需要修正索引
    if (from < overIndex && where === "after") to -= 1;
    if (from > overIndex && where === "before") to += 0;
    if (from === to || from + 1 === to) return; // 原地
    dispatch({ type: "reorder", from, to });
    setDragPreview(null);
  };

  // 计算 hover 位置（上半/下半）
  const whereFromEvent = (e: React.DragEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return e.clientY < rect.top + rect.height / 2 ? "before" : "after";
  };

  return (
    <div className="relative">
      <div className="mx-auto grid max-w-4xl grid-cols-[52px_1fr_40px] gap-2 px-5 py-8">
        <div /> {/* 左导轨留白 */}
        <div className="min-h-[60vh]">
          <Toolbar />
          {state.blocks.map((b, i) => {
            const isActive = state.activeId === b.id;
            const previewHere = dragPreview && dragPreview.index === i ? dragPreview.where : null;

            return (
              <div
                key={b.id}
                className={[
                  "group relative flex items-start gap-1 px-2 py-1 transition-colors",
                  "hover:bg-gray-200 hover:shadow-xs",
                  isActive ? "bg-gray-100" : "",
                ].join(" ")}
                onMouseEnter={() => dispatch({ type: "setActive", id: b.id })}

                // 拖放预览
                onDragOver={(e) => {
                  e.preventDefault();
                  const where = whereFromEvent(e);
                  setDragPreview((p) => (p && p.index === i && p.where === where ? p : { index: i, where }));
                }}
                onDragLeave={() => setDragPreview((p) => (p && p.index === i ? null : p))}
                onDrop={(e) => {
                  e.preventDefault();
                  const from = Number(e.dataTransfer.getData("text/plain"));
                  if (Number.isNaN(from)) return;
                  const where = whereFromEvent(e);
                  performDrop(from, i, where);
                }}
              >
                {/* 预览线 */}
                {previewHere === "before" && (
                  <div className="absolute -top-1 left-0 right-0 h-0.5 bg-primary/70" />
                )}
                {previewHere === "after" && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary/70" />
                )}

                {/* 左侧：把手 + 类型徽标 */}
                <div className="mt-1 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <BlockHandle index={i} />
                  <span className="inline-flex select-none items-center rounded px-1 text-[10px] leading-4 text-muted-foreground">
                    {badgeForBlock(b.type)}
                  </span>
                </div>

                {/* 内容区 */}
                <div className="flex-1">
                  <Block
                    block={b}
                    index={i}
                    total={state.blocks.length}
                    onChange={(text) => dispatch({ type: "updateText", id: b.id, text })}
                    onSplitAt={(offset) => {
                      const newId = nanoid();
                      dispatch({ type: "splitAt", id: b.id, offset, newId });
                      pendingFocus.current = { id: newId, offset: 0 };
                    }}
                    onMergeWithPrev={() => {
                      const prev = state.blocks[i - 1]; if (!prev) return;
                      const newOffset = (prev.text || "").length;
                      dispatch({ type: "mergeWithPrev", id: b.id });
                      pendingFocus.current = { id: prev.id, offset: newOffset };
                    }}
                    onSlash={(pos) => setSlashFor({ id: b.id, pos })}
                    focusAt={focusAt}
                    queueCaret={(id, off) => (pendingFocus.current = { id, offset: off })}
                  />
                  {slashFor?.id === b.id && (
                    <SlashMenu anchorId={b.id} onClose={() => setSlashFor(null)} position={slashFor.pos} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div /> {/* 右导轨留白 */}
      </div>
    </div>
  );
}

export default function Editor() {
  return (
    <EditorProvider>
      <EditorInner />
    </EditorProvider>
  );
}

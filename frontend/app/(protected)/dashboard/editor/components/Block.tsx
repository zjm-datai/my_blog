"use client";

import * as React from "react";
import { BlockData } from "../types";
import {
  classForBlock,
  markdownShortcut,
  stripShortcutPrefix,
  getCaretOffsetWithin,
} from "../utils";
import CodeBlock from "./CodeBlock";
import CheckboxBlock from "./CheckboxBlock";
import DividerBlock from "./DividerBlock";
import QuoteBlock from "./QuoteBlock";
import { useEditor } from "../EditorProvider";

export default function Block({
  block,
  index,
  total,
  onChange,
  onSplitAt,
  onMergeWithPrev,
  onSlash,
  focusAt,
  queueCaret,
}: {
  block: BlockData;
  index: number;
  total: number;
  onChange: (text: string) => void;
  onSplitAt: (offset: number) => void;
  onMergeWithPrev: () => void;
  onSlash: (pos: { x: number; y: number }) => void;
  focusAt: (idx: number, atEnd: boolean) => void;
  queueCaret: (id: string, offset: number) => void;
}) {
  const { dispatch } = useEditor();
  const composingRef = React.useRef(false);

  if (block.type === "divider") return <DividerBlock />;
  if (block.type === "code") return <CodeBlock block={block} onChange={onChange} />;
  if (block.type === "checkbox") return <CheckboxBlock block={block} onChange={onChange} />;
  if (block.type === "quote") return <QuoteBlock text={block.text} onChange={onChange} />;

  const placeholder =
    block.type === "heading1" ? "标题 1" :
    block.type === "heading2" ? "标题 2" :
    block.type === "heading3" ? "标题 3" : "输入内容，或输入 “/”";

  /** 将当前文本按 Markdown 规则转换为块类型（若匹配） */
  const tryTransform = (text: string) => {
    const to = markdownShortcut(text);
    if (!to) return false;
    onChange(stripShortcutPrefix(text));     // 先去掉前缀
    queueCaret(block.id, 0);                 // 光标回到行首（最稳）
    const evt = new CustomEvent("transform-block", { detail: { id: block.id, to } });
    window.dispatchEvent(evt);
    return true;
  };

  const commonProps = {
    className: [
      classForBlock(block.type),
      "outline-none ring-0 border-0 bg-transparent",
      "rounded-md -mx-1 px-1 transition-colors",
    ].join(" "),
    contentEditable: true,
    suppressContentEditableWarning: true,
    "data-block-id": block.id,
    role: "textbox" as const,
    "aria-multiline": "true",
    "aria-placeholder": placeholder,
    "data-placeholder": placeholder,

    onFocus: () => dispatch({ type: "setActive", id: block.id }),

    onCompositionStart: () => { composingRef.current = true; },

    onCompositionEnd: (e: React.CompositionEvent<HTMLElement>) => {
      composingRef.current = false;
      const el = e.currentTarget as HTMLElement;
      const text = el.innerText;
      const off = getCaretOffsetWithin(el);
      queueCaret(block.id, off);    // 先记录
      onChange(text);               // 更新
      // 中文结束也尝试转换（兼容 “直接打出##” ）
      if (/^#{1,3}$/.test(text.trim())) {
        queueCaret(block.id, 0);
        tryTransform(text);
      } else {
        tryTransform(text); // 普通情况也检测一次
      }
    },

    onInput: (e: React.FormEvent<HTMLElement>) => {
      if (composingRef.current) return;
      const el = e.currentTarget as HTMLElement;
      const text = el.innerText;

      // 记录当前光标，先于状态更新
      const off = getCaretOffsetWithin(el);
      queueCaret(block.id, off);

      if (text.trim() === "/") {
        const r = window.getSelection()?.getRangeAt(0).getBoundingClientRect();
        if (r) onSlash({ x: r.left, y: r.bottom + 8 });
        return;
      }
      onChange(text);

      // 即时转换（允许没有空格）
      if (/^#{1,3}$/.test(text.trim())) return; // 输入“##”暂不立刻剥离，避免抖动；交给空格/回车/合成结束
      tryTransform(text);
    },

    onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
      const el = e.currentTarget as HTMLElement;
      if (composingRef.current) return;

      // 空格或回车：确保“##”能立刻转标题
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") {
        const raw = (el.innerText || "").trim();
        if (/^#{1,3}$/.test(raw)) {
          e.preventDefault();
          onChange("");       // 清掉前缀
          queueCaret(block.id, 0);
          tryTransform(raw);
          if (e.key === "Enter") return; // 回车就不再分割
        }
      }

      // Enter → 分割
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        const offset = getCaretOffsetWithin(el);
        onSplitAt(offset);
        return;
      }

      // Backspace：首位合并
      if (e.key === "Backspace") {
        const sel = window.getSelection();
        const atStart = sel && sel.anchorOffset === 0 && sel.focusOffset === 0;
        if (atStart) {
          e.preventDefault();
          onMergeWithPrev();
          return;
        }
      }

      // 上/下：首/尾跨块
      if (e.key === "ArrowUp") {
        const off = getCaretOffsetWithin(el);
        if (off === 0 && index > 0) { e.preventDefault(); focusAt(index - 1, true); }
      }
      if (e.key === "ArrowDown") {
        const off = getCaretOffsetWithin(el);
        const len = (el.innerText || "").length;
        if (off === len && index < total - 1) { e.preventDefault(); focusAt(index + 1, false); }
      }
    },

    children: block.text || "",
  };

  switch (block.type) {
    case "heading1": return React.createElement("h1", commonProps);
    case "heading2": return React.createElement("h2", commonProps);
    case "heading3": return React.createElement("h3", commonProps);
    default:         return React.createElement("p",  commonProps);
  }
}

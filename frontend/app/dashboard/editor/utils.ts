import { BlockData, BlockType, EditorState } from "./types";

export const nanoid = (size = 8) =>
  Array.from(crypto.getRandomValues(new Uint8Array(size)))
    .map((b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36])
    .join("");

export const defaultDoc = (): EditorState => ({
  blocks: [
    { id: nanoid(), type: "heading1", text: "无标题文档" },
    { id: nanoid(), type: "paragraph", text: "输入 “/” 以插入块，或用 Markdown 快捷键（#、##、>、``` 等）。" },
  ],
  updatedAt: Date.now(),
});

export const emptyBlock = (type: BlockType = "paragraph", text = ""): BlockData => ({
  id: nanoid(),
  type,
  text,
});

export function loadLocal(key = "editor:doc"): EditorState {
  if (typeof window === "undefined") return defaultDoc();
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultDoc();
    return JSON.parse(raw) as EditorState;
  } catch {
    return defaultDoc();
  }
}
export function saveLocal(state: EditorState, key = "editor:doc") {
  if (typeof window === "undefined") return;
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}

/** 更宽松的识别（允许没有空格，也允许只输入 ### 就触发） */
export function markdownShortcut(line: string): BlockType | null {
  const s = line.trimStart();
  if (/^#{1}(\s|$)/.test(s)) return "heading1";
  if (/^#{2}(\s|$)/.test(s)) return "heading2";
  if (/^#{3}(\s|$)/.test(s)) return "heading3";
  if (/^>\s?/.test(s)) return "quote";
  if (/^- \[ \]\s/.test(s) || /^\* \[ \]\s/.test(s)) return "checkbox";
  if (/^`{3}(\s|$)/.test(s)) return "code";
  if (/^---$/.test(s) || /^—{3,}$/.test(s)) return "divider";
  return null;
}
export function stripShortcutPrefix(text: string): string {
  return text
    .replace(/^#{1,3}(\s)?/, "")
    .replace(/^>\s?/, "")
    .replace(/^(-|\*) \[ \]\s/, "")
    .replace(/^`{3}\s?/, "")
    .replace(/^---$/, "");
}

/** 版式层次更明显（无边框感） */
export function classForBlock(type: BlockType): string {
  switch (type) {
    case "heading1": return "text-4xl font-bold leading-tight tracking-tight mb-2";
    case "heading2": return "text-2xl font-semibold leading-snug tracking-tight mt-6 mb-2";
    case "heading3": return "text-xl font-semibold leading-snug tracking-tight mt-4 mb-1.5";
    case "quote":    return "border-l-2 pl-3 italic text-muted-foreground my-2";
    case "code":     return "font-mono text-sm bg-muted/40 rounded-md px-3 py-2 leading-6 my-2 whitespace-pre-wrap";
    case "checkbox": return "flex items-start gap-2 leading-7 my-1.5";
    case "divider":  return "my-6 border-t";
    default:         return "leading-7 text-base my-1.5";
  }
}

/** 左侧小徽标（仅 hover/active 时显示） */
export function badgeForBlock(type: BlockType): string {
  switch (type) {
    case "heading1": return "H1";
    case "heading2": return "H2";
    case "heading3": return "H3";
    case "quote":    return "❝";
    case "checkbox": return "☑︎";
    case "code":     return "</>";
    case "divider":  return "—";
    default:         return "¶";
  }
}

/* === Caret helpers === */
export function getCaretOffsetWithin(el: HTMLElement): number {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return (el.innerText || "").length;
  const range = sel.getRangeAt(0);
  const pre = range.cloneRange();
  pre.selectNodeContents(el);
  pre.setEnd(range.endContainer, range.endOffset);
  return pre.toString().length;
}
export function setCaretAt(el: HTMLElement, offset: number) {
  const seek = (node: Node, remain: number): { node: Node; offset: number } => {
    if (node.nodeType === Node.TEXT_NODE) return { node, offset: Math.min(remain, (node.textContent || "").length) };
    for (let i = 0; i < node.childNodes.length; i++) {
      const child = node.childNodes[i];
      const len = child.textContent?.length ?? 0;
      if (remain <= len) return seek(child, remain);
      remain -= len;
    }
    return { node, offset: node.textContent?.length ?? 0 };
  };
  const sel = window.getSelection(); if (!sel) return;
  const { node, offset: off } = seek(el, offset);
  const range = document.createRange(); range.setStart(node, off); range.collapse(true);
  sel.removeAllRanges(); sel.addRange(range);
}

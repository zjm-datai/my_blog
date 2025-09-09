"use client";

import React, { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { BlockData, BlockType, EditorState } from "./types";
import { defaultDoc, loadLocal, saveLocal, emptyBlock } from "./utils";

type Action =
  | { type: "init"; payload: EditorState }
  | { type: "setActive"; id: string | null }
  | { type: "updateText"; id: string; text: string }
  | { type: "toggleCheckbox"; id: string }
  | { type: "transform"; id: string; to: BlockType }
  | { type: "insertBelow"; id: string; block?: BlockData }
  | { type: "insertAbove"; id: string; block?: BlockData }
  | { type: "splitAt"; id: string; offset: number; newId: string }
  | { type: "mergeWithPrev"; id: string }
  | { type: "delete"; id: string }
  | { type: "moveUp"; id: string }
  | { type: "moveDown"; id: string }
  | { type: "reorder"; from: number; to: number };

interface EditorCtxShape {
  state: EditorState & { activeId: string | null };
  dispatch: React.Dispatch<Action>;
}

function reducer(
  state: (EditorState & { activeId: string | null }),
  action: Action
): EditorState & { activeId: string | null } {
  const s = { ...state, blocks: [...state.blocks] };

  const findIndex = (id: string) => s.blocks.findIndex((b) => b.id === id);

  switch (action.type) {
    case "init":
      return { ...action.payload, activeId: action.payload.blocks[0]?.id ?? null };

    case "setActive":
      return { ...s, activeId: action.id };

    case "updateText": {
      const idx = findIndex(action.id);
      if (idx >= 0) s.blocks[idx] = { ...s.blocks[idx], text: action.text };
      break;
    }

    case "toggleCheckbox": {
      const idx = findIndex(action.id);
      if (idx >= 0) s.blocks[idx] = { ...s.blocks[idx], checked: !s.blocks[idx].checked };
      break;
    }

    case "transform": {
      const idx = findIndex(action.id);
      if (idx >= 0) {
        const cur = s.blocks[idx];
        s.blocks[idx] = {
          id: cur.id,
          type: action.to,
          text: cur.text ?? "",
          checked: action.to === "checkbox" ? !!cur.checked : undefined,
        };
      }
      break;
    }

    case "insertBelow": {
      const idx = findIndex(action.id);
      const insert = action.block ?? emptyBlock();
      if (idx >= 0) s.blocks.splice(idx + 1, 0, insert);
      s.activeId = insert.id;
      break;
    }

    case "insertAbove": {
      const idx = findIndex(action.id);
      const insert = action.block ?? emptyBlock();
      if (idx >= 0) s.blocks.splice(idx, 0, insert);
      s.activeId = insert.id;
      break;
    }

    case "splitAt": {
      const idx = findIndex(action.id);
      if (idx >= 0) {
        const cur = s.blocks[idx];
        const text = cur.text ?? "";
        const before = text.slice(0, action.offset);
        const after = text.slice(action.offset);
        s.blocks[idx] = { ...cur, text: before };
        const next: BlockData = {
          id: action.newId,
          type: cur.type === "divider" ? "paragraph" : cur.type,
          text: after,
          checked: cur.type === "checkbox" ? false : undefined,
        };
        s.blocks.splice(idx + 1, 0, next);
        s.activeId = next.id;
      }
      break;
    }

    case "mergeWithPrev": {
      const idx = findIndex(action.id);
      if (idx > 0) {
        const cur = s.blocks[idx];
        const prev = s.blocks[idx - 1];
        s.blocks[idx - 1] = { ...prev, text: (prev.text || "") + (cur.text || "") };
        s.blocks.splice(idx, 1);
        s.activeId = prev.id;
      } else if (idx === 0 && s.blocks.length > 1) {
        s.blocks.splice(0, 1);
        s.activeId = s.blocks[0]?.id ?? null;
      }
      break;
    }

    case "delete": {
      const idx = findIndex(action.id);
      if (idx >= 0) {
        s.blocks.splice(idx, 1);
        const next = s.blocks[idx] ?? s.blocks[idx - 1] ?? emptyBlock();
        if (s.blocks.length === 0) s.blocks.push(next);
        s.activeId = next.id;
      }
      break;
    }

    case "moveUp": {
      const idx = findIndex(action.id);
      if (idx > 0) {
        const [item] = s.blocks.splice(idx, 1);
        s.blocks.splice(idx - 1, 0, item);
        s.activeId = item.id;
      }
      break;
    }

    case "moveDown": {
      const idx = findIndex(action.id);
      if (idx >= 0 && idx < s.blocks.length - 1) {
        const [item] = s.blocks.splice(idx, 1);
        s.blocks.splice(idx + 1, 0, item);
        s.activeId = item.id;
      }
      break;
    }

    case "reorder": {
      const [item] = s.blocks.splice(action.from, 1);
      s.blocks.splice(action.to, 0, item);
      s.activeId = item.id;
      break;
    }
  }

  s.updatedAt = Date.now();
  return s;
}

const EditorCtx = createContext<EditorCtxShape | null>(null);

export function useEditor() {
  const ctx = useContext(EditorCtx);
  if (!ctx) throw new Error("useEditor must be used within EditorProvider");
  return ctx;
}

export default function EditorProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { ...defaultDoc(), activeId: null });

  useEffect(() => {
    dispatch({ type: "init", payload: loadLocal() });
  }, []);

  useEffect(() => {
    const t = setTimeout(() => saveLocal(state), 400);
    return () => clearTimeout(t);
  }, [state]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <EditorCtx.Provider value={value}>{children}</EditorCtx.Provider>;
}

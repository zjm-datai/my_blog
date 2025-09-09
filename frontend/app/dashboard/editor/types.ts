export type BlockType =
  | "paragraph"
  | "heading1"
  | "heading2"
  | "heading3"
  | "quote"
  | "checkbox"
  | "code"
  | "divider";

export interface BlockData {
  id: string;
  type: BlockType;
  text?: string;         // paragraph/heading/quote
  checked?: boolean;     // checkbox
  language?: string;     // code
}

export interface EditorState {
  blocks: BlockData[];
  updatedAt: number;
}

export type CommandId =
  | "toggleBold"
  | "toggleItalic"
  | "toggleCode"
  | "insertLink"
  | "insertBlockAbove"
  | "insertBlockBelow"
  | "deleteBlock"
  | "transformTo";

"use client";

import { BlockData } from "../types";
import { classForBlock } from "../utils";
import { useEditor } from "../EditorProvider";

export default function CheckboxBlock({ block, onChange }: {
  block: BlockData;
  onChange: (text: string) => void;
}) {
  const { dispatch } = useEditor();
  return (
    <div className={classForBlock("checkbox")}>
      <input
        type="checkbox"
        className="mt-1 h-4 w-4"
        checked={!!block.checked}
        onChange={() => dispatch({ type: "toggleCheckbox", id: block.id })}
      />
      <div
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => onChange((e.target as HTMLElement).innerText)}
        data-block-id={block.id}
      >
        {block.text || ""}
      </div>
    </div>
  );
}

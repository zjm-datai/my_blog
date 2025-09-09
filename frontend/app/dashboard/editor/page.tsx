import EditorWrapper from "./EditorWrapper";

export default function EditorPage() {
  return (
    <div className="min-h-[100dvh] bg-background">
      <div className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-12 max-w-4xl items-center justify-between px-5 text-sm">
          <div className="truncate text-muted-foreground">编辑器</div>
          <div className="flex items-center gap-2">
            <button className="rounded px-3 py-1.5 text-xs hover:bg-accent">预览</button>
            <button className="rounded bg-primary px-3 py-1.5 text-xs text-primary-foreground hover:opacity-90">发布</button>
          </div>
        </div>
      </div>
      <EditorWrapper />
    </div>
  );
}

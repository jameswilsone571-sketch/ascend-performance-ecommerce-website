import { ApMark } from "@/components/Logo";

/** Fixed vertical rail (desktop only) — the machined edge of the placard. */
export function SideRail() {
  return (
    <aside
      aria-hidden="true"
      className="fixed left-0 top-0 z-40 hidden h-screen w-16 flex-col items-center justify-between border-r border-line bg-ink py-7 xl:flex"
    >
      <ApMark className="h-5 w-auto text-white" />
      <div className="flex flex-1 items-center">
        <div className="h-24 w-px bg-line" />
      </div>
      <div
        className="label whitespace-nowrap text-muted"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
      >
        Designed to Ascend.
      </div>
      <div className="mt-7 h-10 w-px bg-line" />
    </aside>
  );
}

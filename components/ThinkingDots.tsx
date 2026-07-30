export default function ThinkingDots() {
  return (
    <div className="flex gap-3 animate-fadeUp">
      <div className="mt-0.5 h-7 w-7 shrink-0 rounded-full flex items-center justify-center text-[11px] font-semibold font-display bg-signal-soft text-signal-dim border border-signal/25">
        R
      </div>
      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-paper-raised border border-paper-border shadow-soft px-4 py-3.5 h-[42px]">
        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulseDot [animation-delay:0ms]" />
        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulseDot [animation-delay:150ms]" />
        <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulseDot [animation-delay:300ms]" />
      </div>
    </div>
  );
}

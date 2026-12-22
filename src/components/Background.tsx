/** Soft drifting colour glows, fixed behind every page. */
const Background = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <div className="glow -left-24 -top-32 size-96 bg-[rgb(29_78_216/var(--glow))]" />
    <div className="glow -right-24 top-1/3 size-96 bg-[rgb(0_162_230/calc(var(--glow)*0.6))]" />
    <div className="glow -bottom-32 left-1/3 size-80 bg-[rgb(29_78_216/calc(var(--glow)*0.8))]" />
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky/35 to-transparent" />
  </div>
);

export default Background;

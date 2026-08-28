import PropTypes from "prop-types";

export default function Marquee({ items, dark = false }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-10 py-2">
        {row.map((item, i) => (
          <span
            key={i}
            className={`inline-flex shrink-0 items-center gap-6 whitespace-nowrap text-sm font-medium tracking-wide ${
              dark ? "text-white/40" : "text-ink/40"
            }`}
          >
            <span>{item}</span>
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-accent/60" : "bg-accent/50"}`} />
          </span>
        ))}
      </div>
      {/* Edge fade masks */}
      <div className={`pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r ${dark ? "from-ink" : "from-white"} to-transparent`} />
      <div className={`pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l ${dark ? "from-ink" : "from-white"} to-transparent`} />
    </div>
  );
}

Marquee.propTypes = {
  items: PropTypes.arrayOf(PropTypes.string).isRequired,
  dark: PropTypes.bool,
};

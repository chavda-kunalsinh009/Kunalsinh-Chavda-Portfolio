const stats = [
  { n: "30+", l: "Websites optimized" },
  { n: "28+", l: "Clients served" },
  { n: "2.6", l: "Years of experience" },
  { n: "6", l: "Industries served" },
];

export default function StatsBand() {
  return (
    <section className="ed-band mt-12" aria-label="At a glance">
      <dl className="ed-container grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.l}
            className={`py-7 md:py-9 px-3 md:px-6 border-[rgba(244,240,232,0.22)] ${
              i % 2 === 0 ? "border-r" : ""
            } ${i < 2 ? "border-b md:border-b-0" : ""} md:border-r ${i === 3 ? "md:border-r-0" : ""} ${
              i === 0 ? "md:pl-0" : ""
            }`}
          >
            <dd className="font-serif-display text-5xl md:text-6xl leading-none">{s.n}</dd>
            <dt className="mt-3 label-mono opacity-80">{s.l}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

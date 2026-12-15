const items = [
  "Technical SEO",
  "On-page SEO",
  "AEO",
  "GEO",
  "AI Overviews",
  "Schema & entities",
  "Content strategy",
  "Local SEO",
  "Link building",
  "AI-driven workflows",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span key={t} className="ticker-item">
          {t}
          <span className="ticker-dot">◆</span>
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker mt-10" aria-label="Areas of work">
      <div className="ticker-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}

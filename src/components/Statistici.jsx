export default function Statistici({ date, primul, alDoilea, moneda }) {
  if (!date) {
    return (
      <section className="panou">
        <h2>Statistici: preț</h2>
        <div className="stat-grid">
          {["Minim", "Maxim", "Medie", "Total"].map((eticheta) =>
            <div className="stat" key={eticheta}><span>{eticheta}</span><b>-</b></div>
          )}
        </div>
        <p className="ajutor">Încarcă datele pentru a vedea statisticile.</p>
      </section>
    );
  }

  return (
    <section className="panou">
      <h2>Statistici: preț</h2>
      <div className="stat-grid">
        <div className="stat"><span>Minim</span><b>{date.minim} {moneda}</b></div>
        <div className="stat"><span>Maxim</span><b>{date.maxim} {moneda}</b></div>
        <div className="stat"><span>Medie</span><b>{date.medie.toFixed(1)} {moneda}</b></div>
        <div className="stat"><span>Total</span><b>{date.total} {moneda}</b></div>
      </div>
      <h3>Top 2 după preț</h3>
      {primul && <p>1. {primul.titlu} ({primul.pret} {moneda})</p>}
      {alDoilea && <p>2. {alDoilea.titlu} ({alDoilea.pret} {moneda})</p>}
    </section>
  );
}
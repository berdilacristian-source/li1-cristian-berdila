export default function Jurnal({ inregistrari }) {
  return (
    <section className="panou">
      <h2>Jurnalul aplicației (ultimele 5)</h2>
      <div className="jurnal">
        {inregistrari.slice(0, 5).map((inregistrare, index) => {
          const esteEroare = Boolean(inregistrare.cod);
          return <p key={index} className={(esteEroare ? "text-eroare " : "") +
            (inregistrare.esteRecenta() ? "recent" : "")}>
            {inregistrare.text()}
          </p>;
        })}
      </div>
    </section>
  );
}
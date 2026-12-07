export default function Antet({ student, vreme, eroareVreme, incarcaVremea, seIncarcaVremea }) {
  const { nume, grupa, varianta } = student;

  return (
    <header className="antet">
      <div>
        <h1>Biblioteca școlară</h1>
        <p>Realizat de {nume} · Grupa {grupa} · Varianta {varianta}</p>
      </div>
      <div className="meteo">
        <div>
          <strong>Vremea acum în Comrat</strong>
          <div className="meteo-valori">
            <b>{vreme ? vreme.temperatura.toFixed(1) + " °C" : "--"}</b>
            <span>{vreme ? "vânt " + vreme.vant.toFixed(1) + " km/h" : (eroareVreme ? "Vremea nu este disponibilă" : "Apasă butonul pentru date")}</span>
          </div>
        </div>
        <button onClick={incarcaVremea} disabled={seIncarcaVremea}>
          {seIncarcaVremea ? "Se încarcă..." : "Actualizează vremea"}
        </button>
      </div>
    </header>
  );
}
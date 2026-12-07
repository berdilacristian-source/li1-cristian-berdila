import { useState } from "react";
import Antet from "./components/Antet.jsx";
import Grila from "./components/Grila.jsx";
import Statistici from "./components/Statistici.jsx";
import PanouCalculator from "./components/PanouCalculator.jsx";
import ListaMea from "./components/ListaMea.jsx";
import Jurnal from "./components/Jurnal.jsx";
import { incarcaJson, incarcaVremea } from "./servicii/api.js";
import { creeazaCarte } from "./modele/CarteRara.js";
import { Inregistrare, InregistrareEroare } from "./modele/Inregistrare.js";
import { CONFIG_IMPLICIT } from "./utilitare/config.js";
import { statistici, top2 } from "./utilitare/statistici.js";

const CONFIG = { ...CONFIG_IMPLICIT, zecimaleMedie: 1, maxJurnal: 5 };
const STUDENT = { nume: "Cristian Berdila", grupa: 1, varianta: 1 };

export default function App() {
  const [carti, setCarti] = useState([]);
  const [filtru, setFiltru] = useState("Toate");
  const [sortare, setSortare] = useState("pretCrescator");
  const [mesaj, setMesaj] = useState("");
  const [eroare, setEroare] = useState("");
  const [seIncarca, setSeIncarca] = useState(false);
  const [vreme, setVreme] = useState(null);
  const [eroareVreme, setEroareVreme] = useState(false);
  const [seIncarcaVremea, setSeIncarcaVremea] = useState(false);
  const [notite, setNotite] = useState([
    { id: 1, text: "Enigma Otiliei", prioritate: "Urgentă", finalizata: false },
    { id: 2, text: "Plumb", prioritate: "Normală", finalizata: true },
    { id: 3, text: "Cosmos", prioritate: "Normală", finalizata: false }
  ]);
  const [inregistrari, setInregistrari] = useState([new Inregistrare("Aplicația a pornit.")]);

  function adaugaInJurnal(inregistrare) {
    setInregistrari((vechi) => [inregistrare, ...vechi].slice(0, CONFIG.maxJurnal));
  }

  async function incarcaCarti() {
    setSeIncarca(true);
    setEroare("");
    setMesaj("");
    try {
      const date = await incarcaJson("/date/carti.json");
      const cartiNoi = date.map(creeazaCarte);
      setCarti(cartiNoi);
      setMesaj("Au fost încărcate " + cartiNoi.length + " cărți din date/carti.json.");
      adaugaInJurnal(new Inregistrare("Au fost încărcate " + cartiNoi.length + " cărți din carti.json."));
    } catch (eroareNoua) {
      setCarti([]);
      setEroare("Datele nu au putut fi încărcate. " + eroareNoua.message);
      adaugaInJurnal(new InregistrareEroare(eroareNoua.message, 404));
    } finally {
      setSeIncarca(false);
    }
  }

  async function testeazaEroarea() {
    setMesaj("");
    setEroare("");
    adaugaInJurnal(new Inregistrare("S-a cerut fișierul date/carti-vechi.json."));
    try {
      await incarcaJson("/date/carti-vechi.json");
    } catch (eroareNoua) {
      setCarti([]);
      setEroare("Datele nu au putut fi încărcate. " + eroareNoua.message);
      adaugaInJurnal(new InregistrareEroare("date/carti-vechi.json nu a fost găsit", 404));
    }
  }

  async function actualizeazaVremea() {
    setSeIncarcaVremea(true);
    try {
      const date = await incarcaVremea(46.3, 28.66);
      setVreme(date);
      setEroareVreme(false);
      adaugaInJurnal(new Inregistrare("Vremea în Comrat a fost actualizată."));
    } catch (eroareNoua) {
      setEroareVreme(true);
      adaugaInJurnal(new InregistrareEroare(eroareNoua.message, 500));
    } finally {
      setSeIncarcaVremea(false);
    }
  }

  function schimbaFiltru(categorie) {
    setFiltru(categorie);
    adaugaInJurnal(new Inregistrare("Filtrul „" + categorie + "” a fost aplicat."));
  }

  const cartiFiltrate = carti.filter((carte) => carte.areCategoria(filtru));
  const cartiAfisate = [...cartiFiltrate].sort((a, b) => {
    if (sortare === "pretCrescator") return a.pret - b.pret;
    if (sortare === "pretDescrescator") return b.pret - a.pret;
    return b.pagini - a.pagini;
  });

  let dateStatistici = null;
  let primul = null;
  let alDoilea = null;
  if (cartiAfisate.length > 0) {
    const valori = cartiAfisate.map((carte) => carte.pret);
    const { minim, maxim, medie, total } = statistici(...valori);
    dateStatistici = { minim, maxim, medie, total };
    [primul, alDoilea] = top2(cartiAfisate, "pret");
  }

  return (
    <main className="pagina">
      <Antet student={STUDENT} vreme={vreme} eroareVreme={eroareVreme} incarcaVremea={actualizeazaVremea}
        seIncarcaVremea={seIncarcaVremea} />

      <section className="bara-actiuni">
        <div className="butoane-actiuni">
          <button onClick={incarcaCarti} disabled={seIncarca}>
            {seIncarca ? "Se încarcă..." : "Încarcă cărțile"}
          </button>
          <button className="buton-eroare" onClick={testeazaEroarea}>Testează eroarea</button>
        </div>
        {mesaj && <p className="mesaj-succes">{mesaj}</p>}
        {eroare && <p className="mesaj-eroare">{eroare}</p>}
        <div className="filtre-sortare">
          <div className="filtre">
            {["Toate", "Roman", "Poezie", "Știință"].map((categorie) =>
              <button key={categorie} className={filtru === categorie ? "activ" : ""}
                onClick={() => schimbaFiltru(categorie)}>{categorie}</button>
            )}
          </div>
          <label>Sortare:
            <select value={sortare} onChange={(eveniment) => setSortare(eveniment.target.value)}>
              <option value="pretCrescator">Preț ↑</option>
              <option value="pretDescrescator">Preț ↓</option>
              <option value="paginiDescrescator">Pagini ↓</option>
            </select>
          </label>
        </div>
      </section>

      <Grila carti={cartiAfisate} />

      <div className="coloane">
        <div className="coloana">
          <Statistici date={dateStatistici} primul={primul} alDoilea={alDoilea} moneda={CONFIG.moneda} />
          <PanouCalculator />
        </div>
        <div className="coloana">
          <ListaMea notite={notite} setNotite={setNotite} />
          <Jurnal inregistrari={inregistrari} />
        </div>
      </div>
    </main>
  );
}
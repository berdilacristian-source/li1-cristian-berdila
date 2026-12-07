import { useState } from "react";

export default function ListaMea({ notite, setNotite }) {
  const [text, setText] = useState("");
  const [prioritate, setPrioritate] = useState("Normală");
  const [mesaj, setMesaj] = useState("");

  function adauga() {
    if (!text.trim()) {
      setMesaj("Scrie ceva mai întâi.");
      return;
    }
    const notitaNoua = {
      id: Date.now(),
      text: text.trim(),
      prioritate,
      finalizata: false
    };
    setNotite([...notite, notitaNoua]);
    setText("");
    setMesaj("");
  }

  function schimbaStarea(id) {
    setNotite(notite.map((notita) =>
      notita.id === id ? { ...notita, finalizata: !notita.finalizata } : notita
    ));
  }

  function sterge(id) {
    setNotite(notite.filter((notita) => notita.id !== id));
  }

  const finalizate = notite.filter((notita) => notita.finalizata).length;

  return (
    <section className="panou">
      <h2>Cărți de citit</h2>
      <div className="formular-notita">
        <input value={text} maxLength="30" placeholder="Scrie o notiță..."
          onChange={(eveniment) => setText(eveniment.target.value)} />
        <select value={prioritate} onChange={(eveniment) => setPrioritate(eveniment.target.value)}>
          <option>Normală</option>
          <option>Urgentă</option>
        </select>
        <button onClick={adauga}>Adaugă</button>
      </div>
      <div className="contor">{text.length} / 30 caractere</div>
      {mesaj && <p className="text-eroare">{mesaj}</p>}
      {notite.length === 0 ? <p className="ajutor">Lista este goală.</p> :
        <ul className="lista-notite">
          {notite.map((notita) =>
            <li key={notita.id} className={notita.prioritate === "Urgentă" ? "notita urgenta" : "notita"}>
              <button className={notita.finalizata ? "bifa bifata" : "bifa"}
                onClick={() => schimbaStarea(notita.id)} aria-label="Marchează finalizarea">
                {notita.finalizata ? "✓" : ""}
              </button>
              <span className={notita.finalizata ? "taiat" : ""}>{notita.text}</span>
              {notita.prioritate === "Urgentă" && <small>Urgentă</small>}
              <button className="sterge" onClick={() => sterge(notita.id)}>Șterge</button>
            </li>
          )}
        </ul>
      }
      <div className="subsol-notite">
        <span>Finalizate: {finalizate} din {notite.length}</span>
        <button className="buton-text" onClick={() => setNotite(notite.filter((notita) => !notita.finalizata))}>
          Șterge finalizatele
        </button>
      </div>
    </section>
  );
}
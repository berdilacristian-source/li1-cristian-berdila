import { useState } from "react";
import Calculator from "../modele/Calculator.js";

const calculator = new Calculator(2, 14);
const taste = [
  ["C", "←", "x²", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "−"],
  ["1", "2", "3", "+"],
  ["1/x", "0", ".", "="]
];

export default function PanouCalculator() {
  const [ecran, setEcran] = useState("0");
  const [calcul, setCalcul] = useState("");
  const [eroare, setEroare] = useState("");

  function apasa(tasta) {
    setEroare("");
    if (/^\d$/.test(tasta)) {
      setEcran(calculator.adaugaCifra(ecran, tasta));
    } else if (tasta === ".") {
      setEcran(calculator.adaugaPunct(ecran));
    } else if (["+", "−", "×", "÷"].includes(tasta)) {
      setEcran(calculator.adaugaOperator(ecran, tasta));
    } else if (tasta === "←") {
      setEcran(calculator.stergeUltimul(ecran));
    } else if (tasta === "C") {
      setEcran(calculator.stergeTot());
      setCalcul("");
    } else if (tasta === "x²" || tasta === "1/x") {
      try {
        setEcran(tasta === "x²" ? calculator.patrat(ecran) : calculator.invers(ecran));
      } catch (eroareNoua) {
        setEroare(eroareNoua.message);
        setEcran("0");
      }
    } else if (tasta === "=") {
      try {
        const rezultat = calculator.calculeaza(ecran);
        setCalcul(rezultat.calcul);
        setEcran(rezultat.rezultat);
      } catch (eroareNoua) {
        setEroare(eroareNoua.message);
        setCalcul(ecran + " =");
        setEcran("0");
      }
    }
  }

  return (
    <section className="panou">
      <h2>Calculator</h2>
      <div className="calculator">
        <div className="afisaj">
          <span>{calcul || " "}</span>
          <strong className={eroare ? "text-eroare" : ""}>{eroare || ecran}</strong>
        </div>
        <div className="taste">
          {taste.flat().map((tasta, index) =>
            <button key={index} className={["C", "=", "÷", "×", "−", "+"].includes(tasta) ? "tasta speciala" : "tasta"}
              onClick={() => apasa(tasta)}>{tasta}</button>
          )}
        </div>
      </div>
    </section>
  );
}
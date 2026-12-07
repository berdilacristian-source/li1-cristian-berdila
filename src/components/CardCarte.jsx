import CarteRara from "../modele/CarteRara.js";

export default function CardCarte({ carte }) {
  const esteRara = carte instanceof CarteRara;

  return (
    <article className={esteRara ? "card-carte rara" : "card-carte"}>
      {esteRara && <span className="eticheta-rara">rară</span>}
      <span className="categorie">{carte.categorie.toUpperCase()}</span>
      <h3>{carte.titlu}</h3>
      <p>{carte.descriere()}</p>
      <strong className="pret">{carte.pretFormatat()}</strong>
    </article>
  );
}
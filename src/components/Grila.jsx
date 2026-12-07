import CardCarte from "./CardCarte.jsx";

export default function Grila({ carti }) {
  if (carti.length === 0) {
    return <div className="gol">Nu există cărți de afișat. Apasă „Încarcă cărțile”.</div>;
  }

  return (
    <div className="grila">
      {carti.map((carte) => <CardCarte key={carte.id} carte={carte} />)}
    </div>
  );
}
import Carte from "./Carte.js";

export default class CarteRara extends Carte {
  constructor(date) {
    super(date);
    this.anEditie = date.anEditie;
  }

  descriere() {
    return super.descriere() + " · rară, ediția din " + this.anEditie;
  }
}

export function creeazaCarte(date) {
  if (date.rara) {
    return new CarteRara(date);
  }

  return new Carte(date);
}
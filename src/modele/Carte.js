export default class Carte {
  constructor({ id, titlu, autor, categorie, pret, pagini }) {
    this.id = id;
    this.titlu = titlu;
    this.autor = autor;
    this.categorie = categorie;
    this.pret = pret;
    this.pagini = pagini;
  }

  pretFormatat() {
    return this.pret.toFixed(2) + " lei";
  }

  descriere() {
    return this.autor + " · " + this.pagini + " pag.";
  }

  areCategoria(categorie) {
    return categorie === "Toate" || this.categorie === categorie;
  }
}
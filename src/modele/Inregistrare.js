export function Inregistrare(mesaj) {
  this.mesaj = mesaj;
  this.moment = new Date();
}

Inregistrare.prototype.text = function () {
  const ora = String(this.moment.getHours()).padStart(2, "0");
  const minute = String(this.moment.getMinutes()).padStart(2, "0");
  const secunde = String(this.moment.getSeconds()).padStart(2, "0");
  return "[" + ora + ":" + minute + ":" + secunde + "] " + this.mesaj;
};

export function InregistrareEroare(mesaj, cod) {
  Inregistrare.call(this, mesaj);
  this.cod = cod;
}

InregistrareEroare.prototype = Object.create(Inregistrare.prototype);
InregistrareEroare.prototype.constructor = InregistrareEroare;

InregistrareEroare.prototype.text = function () {
  const ora = String(this.moment.getHours()).padStart(2, "0");
  const minute = String(this.moment.getMinutes()).padStart(2, "0");
  const secunde = String(this.moment.getSeconds()).padStart(2, "0");
  return "[" + ora + ":" + minute + ":" + secunde + "] EROARE " + this.cod + ": " + this.mesaj;
};
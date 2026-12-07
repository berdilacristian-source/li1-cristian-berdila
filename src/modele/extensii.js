import { Inregistrare } from "./Inregistrare.js";

Inregistrare.prototype.esteRecenta = function () {
  return Date.now() - this.moment.getTime() < 60000;
};
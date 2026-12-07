export default class Calculator {
  constructor(precizie = 2, cifreMaxime = 14) {
    this.precizie = precizie;
    this.cifreMaxime = cifreMaxime;
  }

  adaugaCifra(ecran, cifra) {
    if (ecran === "0" || ecran.startsWith("Eroare")) return cifra;
    const ultimul = ecran.split(/[+−×÷]/).pop();
    if (ultimul.replace(".", "").length >= this.cifreMaxime) return ecran;
    return ecran + cifra;
  }

  adaugaPunct(ecran) {
    const ultimul = ecran.split(/[+−×÷]/).pop();
    if (ultimul.includes(".")) return ecran;
    return ecran + ".";
  }

  adaugaOperator(ecran, operator) {
    if (ecran.startsWith("Eroare")) return "0" + operator;
    if (/[+−×÷]$/.test(ecran)) return ecran.slice(0, -1) + operator;
    if (/[+−×÷]/.test(ecran)) {
      try {
        return this.calculeaza(ecran).rezultat + operator;
      } catch {
        return ecran + operator;
      }
    }
    return ecran + operator;
  }

  stergeUltimul(ecran) {
    if (ecran.length <= 1 || ecran.startsWith("Eroare")) return "0";
    return ecran.slice(0, -1);
  }

  formateaza(numar) {
    return Number(numar.toFixed(this.precizie)).toString();
  }

  calculeaza(ecran) {
    const potrivire = ecran.match(/^(-?\d*\.?\d+)\s*([+−×÷])\s*(-?\d*\.?\d+)$/);
    if (!potrivire) return { rezultat: this.formateaza(Number(ecran)), calcul: ecran + " =" };
    const primul = Number(potrivire[1]);
    const operator = potrivire[2];
    const alDoilea = Number(potrivire[3]);
    if (operator === "÷" && alDoilea === 0) {
      throw new Error("Eroare: împărțire la zero");
    }
    let rezultat = 0;
    if (operator === "+") rezultat = primul + alDoilea;
    if (operator === "−") rezultat = primul - alDoilea;
    if (operator === "×") rezultat = primul * alDoilea;
    if (operator === "÷") rezultat = primul / alDoilea;
    return { rezultat: this.formateaza(rezultat), calcul: ecran + " =" };
  }

  patrat(ecran) {
    return this.formateaza(Number(ecran) ** 2);
  }

  invers(ecran) {
    if (Number(ecran) === 0) throw new Error("Eroare: împărțire la zero");
    return this.formateaza(1 / Number(ecran));
  }

  stergeTot() {
    return "0";
  }
}
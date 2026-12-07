export function statistici(...valori) {
  if (valori.length === 0) {
    return { minim: 0, maxim: 0, medie: 0, total: 0 };
  }

  const minim = Math.min(...valori);
  const maxim = Math.max(...valori);
  const total = valori.reduce((suma, valoare) => suma + valoare, 0);
  const medie = Number((total / valori.length).toFixed(1));

  return { minim, maxim, medie, total };
}

export function top2(lista, camp) {
  const copie = [...lista];
  copie.sort((a, b) => b[camp] - a[camp]);
  return copie.slice(0, 2);
}
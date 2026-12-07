export async function incarcaJson(cale) {
  const raspuns = await fetch(cale);
  if (!raspuns.ok) {
    throw new Error("Serverul a răspuns cu codul " + raspuns.status);
  }
  return await raspuns.json();
}

export async function incarcaVremea(latitudine, longitudine) {
  const adresa = "https://api.open-meteo.com/v1/forecast?latitude=" +
    latitudine + "&longitude=" + longitudine +
    "&current=temperature_2m,wind_speed_10m";
  const raspuns = await fetch(adresa);
  if (!raspuns.ok) {
    throw new Error("Serverul meteo a răspuns cu codul " + raspuns.status);
  }
  const date = await raspuns.json();
  const { current: { temperature_2m, wind_speed_10m } } = date;
  return { temperatura: temperature_2m, vant: wind_speed_10m };
}
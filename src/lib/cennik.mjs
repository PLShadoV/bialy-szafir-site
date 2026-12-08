// Cennik z Room Admin — plik src/data/cennik.json zapisuje Solus (codziennie o 9:00 porównuje z Room Admin,
// zmiany trafiają na stronę dopiero po akcepcie właściciela). Tu tylko formatowanie, bez cen na sztywno.
// Zwykły JS (nie TS), żeby ten sam kod czytał też skrypt prerenderu w Node.

const iso = (d) => d.toISOString().slice(0, 10);

/** Okresy, które jeszcze się nie skończyły (dzień wyjazdu po dzisiejszym). */
export function upcoming(data, today = new Date()) {
  const t = iso(today);
  return (data.periods || []).filter((p) => p.to > t);
}

/** „28.06” z „2027-06-28”. */
export const dm = (s) => `${s.slice(8, 10)}.${s.slice(5, 7)}`;

/** Okres jak w Room Admin: od pierwszej doby do dnia wyjazdu, np. „04.07–11.07”. */
export const periodLabel = (p) => `${dm(p.from)}–${dm(p.to)}`;

/** Lata, których dotyczy cennik (do nagłówka „Cennik 2027”). */
export const years = (periods) => [...new Set(periods.map((p) => p.from.slice(0, 4)))];

export function nightsLabel(n) {
  if (n === 1) return "1 doba";
  const d = n % 10, h = n % 100;
  return d >= 2 && d <= 4 && (h < 10 || h >= 20) ? `${n} doby` : `${n} dób`;
}

/** Nazwa typu domku z Room Admin po liczbie miejsc (np. 4 → „Domek Czteroosobowy”). */
export function typeByCapacity(data, capacity) {
  const t = (data.types || []).find((x) => Number(x.capacity) === Number(capacity));
  return t ? t.name : (data.types && data.types.length === 1 ? data.types[0].name : null);
}

/** Wiersze cennika jednego typu: [{ period, from, to, price, minStay }]. */
export function rowsFor(data, typeName, today = new Date()) {
  return upcoming(data, today)
    .filter((p) => p.prices && p.prices[typeName] != null)
    .map((p) => ({ period: periodLabel(p), from: p.from, to: p.to, price: p.prices[typeName], minStay: p.minStay || null }));
}

/** „520” albo „520,50”. */
export const zl = (v) => (Number.isInteger(v) ? String(v) : String(v.toFixed(2)).replace(".", ","));

/** Najkrótszy i najdłuższy minimalny pobyt (do opisu warunków). */
export function minStayRange(data, today = new Date()) {
  const m = upcoming(data, today).map((p) => p.minStay).filter(Boolean);
  return m.length ? [Math.min(...m), Math.max(...m)] : null;
}

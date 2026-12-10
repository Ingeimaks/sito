// Normalizzazione comune alla ricerca: minuscole e senza accenti,
// così "Raspberry Pi" trova anche "raspberry" e "più" trova "piu".
export function normalizza(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
}

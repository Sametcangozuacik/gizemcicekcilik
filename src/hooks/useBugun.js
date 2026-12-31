import { useSyncExternalStore } from "react";

const abone = () => () => {};
// sv-SE tarihi "2026-12-31" biçiminde yazar
const bugun = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" });
const sunucuda = () => null;

// Türkiye'deki bugünün tarihi. Sayfalar önceden üretildiği için sunucuda null döner.
export default function useBugun() {
  return useSyncExternalStore(abone, bugun, sunucuda);
}

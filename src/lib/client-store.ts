/**
 * Server API ko POST karein; agar server na ho (GitHub Pages static hosting)
 * to data isi browser ke localStorage mein save kar dein aur mode "local"
 * wapas karein taake UI saaf bata sakay ke ye abhi demo mode hai —
 * jhooti "server par save ho gaya" wali baat kabhi nahi.
 */
export async function postWithFallback<T extends { ok?: boolean; error?: string }>(
  path: string,
  payload: unknown,
  storageKey: string,
  method: "POST" | "DELETE" = "POST"
): Promise<{ mode: "server" | "local"; data: T }> {
  // Static hosting (GitHub Pages) par API hai hi nahi — fetch karne se
  // console mein 404 error aata hai. Seedha local save karein.
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
    return saveLocal<T>(payload, storageKey);
  }
  try {
    const res = await fetch(path, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as T | null;
    if (res.ok && data && data.ok) return { mode: "server", data };
    // Server ne saaf mana kiya (validation waghera) — ye asal error hai, fallback nahi.
    if (data && data.error) return { mode: "server", data };
    throw new Error("no-api");
  } catch {
    return saveLocal<T>(payload, storageKey);
  }
}

function saveLocal<T extends { ok?: boolean; error?: string }>(
  payload: unknown,
  storageKey: string
): { mode: "local"; data: T } {
  try {
    const raw = localStorage.getItem(storageKey);
    const list: unknown[] = raw ? (JSON.parse(raw) as unknown[]) : [];
    list.push({ ...(payload as object), savedAt: new Date().toISOString(), mode: "local-demo" });
    while (list.length > 200) list.shift();
    localStorage.setItem(storageKey, JSON.stringify(list));
  } catch {
    /* localStorage band ho to bhi UI demo message dikhaye gi */
  }
  return { mode: "local", data: { ok: true } as T };
}

export const DEMO_NOTE =
  "Abhi demo mode hai (static hosting) — ye sirf aap ke browser mein save huwa hai. Site paid hosting par live honay par server par save hoga.";

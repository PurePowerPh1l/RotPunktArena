/** Kurze Tipps / Easter Eggs neben dem Logo in der Arena-Topbar. */
export const LIVE_STAND_TIPS = [
  // Witze rund um den Stand
  "Neue Vereinswerbung: Lernen Sie schießen – und treffen Sie Freunde!",
  "Ich mache gerne Witze über Schützen. Leider treffen die nicht.",
  "Warum lachen so wenige über Schützenwitze? Weil sie zu treffend sind.",
  "Warum ist die Zehn so beliebt? Weil die Neun nur beinahe war.",
  "Eine Neun ist eine Zehn mit Lampenfieber.",
  "Wer immer die Neun trifft, ist wenigstens konstant.",
  "Zehn ist keine Meinung. Ein Bier danach schon.",
  "Wer die Zehn verfehlt, trifft wenigstens die Theke.",
  "Oans, zwoa, g’suffa – drei, vier, daneben.",
  "Treffen ist Glück. Daneben ist Tradition.",
  "„Das Gewehr zieht nach links.“ – „Seit drei Jahren?“",
  "Der Teiler lügt nicht. Er ist nur manchmal unhöflich.",
  "Die Scheibe hat immer recht. Auch wenn’s wehtut.",
  "Die Scheibe hat keinen Filter. Nur die Wahrheit.",
  "Die Mitte ist klein. Zum Glück ist die Scheibe größer.",
  "Atmen, zielen, abdrücken. Und erst danach schimpfen.",
  "Lichtgewehr: keine Munition, kein Rückstoß, keine Ausrede.",
  "Zehner getroffen – kurz Held, dann wieder nachladen.",
  "Ein Nuller macht dich nicht schlecht. Nur ehrlich.",
  "Kein Treffer, aber die Ausrede war stark.",
  "Beim ersten Schuss zittert die Hand. Beim zweiten die Ausrede.",
  "Die Zehn ist rund. Die Ausrede nach der Sechs leider auch.",
  "Der Unterschied zwischen Schießstand und Stammtisch? Am Stand zählt jeder Schuss, am Stammtisch jede Ausrede.",
  "„Wie war deine Serie?“ – „Kurz.“ – „Wie viele Zehner?“ – „Des war ned die Frage.“",
  "Der Schützenmeister fragt: „Wer hat die Zehn?“ – Aus der letzten Reihe: „I hätt gern a Helle.“",
  "„Des war knapp!“ – „Knapp daneben is aa vorbei.“",
  "Manche treffen ins Schwarze. Andere treffen die Entscheidung: noch a Maß.",
  "Im Schützenverein wird Präzision großgeschrieben. Nur die Heimgehzeit bleibt flexibel.",
  "Erst die Serie, dann die Brotzeit. Meistens.",
  // Bedienungstipps
  "Tipp: Unten zwischen Training und Wettkampf umschalten — während einer Session gesperrt.",
  "Tipp: Übung starten braucht Badge „Verbunden“. Der Link kommt beim App-Start — nicht erst bei der Serie.",
  "Tipp: Rechts Punkte oder Teiler wählen — die Anzeige kannst du live wechseln.",
  "Tipp: Unter der Scheibe Wert / Nr. / Aus steuert die Treffer-Beschriftung.",
  "Tipp: Endlosmodus speichert nicht in der Statistik — nur fürs freie Üben.",
  "Tipp: Serie zurücksetzen vor 10 Schüssen? Die Serie landet nicht in der Statistik.",
  "Tipp: Nach Serienende: Schuss antippen, Mausrad zoomen, ziehen — Doppelklick setzt zurück.",
  "Tipp: Strg+P druckt das aktuelle Schussbild.",
  "Tipp: Der Punkt neben der Navigation zeigt den Live-Link-Status.",
  "Tipp: Esc beendet das Vollbild.",
  "Tipp: Arena = schießen, Statistik = Historie, Verwaltung = Stammdaten & Wettkämpfe.",
  "Tipp: Die Ton-Taste schaltet die Schusssounds stumm.",
  "Tipp: Nur aktive Wettkämpfe erscheinen in der Arena — Status in der Verwaltung setzen.",
  "Tipp: Schützen aus der Liste auf die Startliste ziehen. Rausziehen entfernt sie wieder.",
  "Tipp: Starter wählen, dann „Zur Arena“ — Wettkampf und Schütze sind sofort geladen.",
  "Tipp: Nachkauf startet nach „Fertig“ eine neue Serie — wenn der Wettkampf das erlaubt.",
  "Tipp: Im Wettkampf beendet „Nächster Schütze“ den aktuellen und startet den nächsten.",
  // Witze zu App-Funktionen
  "Simulator-Modus heißt bei uns „üben ohne Konsequenzen“. Auch für die Ausrede danach.",
  "Bluetooth verbindet das Lichtgewehr. Leider nicht die Hand mit der Zehn.",
  "Endlosmodus speichert nix in der Statistik. Dein Ehrgeiz merkt sich’s trotzdem.",
  "„Serie zurücksetzen vor 10 Schüssen“ heißt auf Deutsch: Es war eh nix.",
  "Die Arena ist zum Schießen da. Die Statistik zum Erklären, warum’s nicht geklappt hat.",
  "Ton stummschalten hilft gegen Schusssounds. Gegen Kommentare vom Nachbarstand leider nicht.",
  "„Nächster Schütze“ beendet die Serie. Genau wie der Wirt mit „Sperrstunde!“.",
  "Nachkauf startet eine neue Serie. Der Nachkauf an der Theke braucht keinen Wettkampf-Modus.",
  "Nur aktive Wettkämpfe erscheinen in der Arena. Ausreden erscheinen überall.",
] as const;

/** Ab dieser Länge Soft-Umbruch in zwei Zeilen (Wortgrenze nahe der Mitte). */
export const LIVE_STAND_TIP_WRAP_AT = 60;

export function pickLiveStandTip(exclude?: string): string {
  const pool =
    exclude && LIVE_STAND_TIPS.length > 1
      ? LIVE_STAND_TIPS.filter((t) => t !== exclude)
      : LIVE_STAND_TIPS;
  return pool[Math.floor(Math.random() * pool.length)] ?? LIVE_STAND_TIPS[0]!;
}

/**
 * Kurze Sprüche bleiben einzeilig; längere werden an einer natürlichen
 * Stelle nahe der Mitte umgebrochen (Dialog-Gedankenstrich, Satzzeichen, Leerzeichen).
 */
export function formatLiveStandTip(tip: string): string {
  const text = tip.trim();
  if (text.length <= LIVE_STAND_TIP_WRAP_AT) return text;

  const mid = Math.ceil(text.length / 2);
  const preferred = [" – ", " — ", ". ", "? ", "! ", ": ", ", ", " "];
  let bestAt = -1;
  let bestDist = Number.POSITIVE_INFINITY;

  for (const sep of preferred) {
    let from = 0;
    while (from < text.length) {
      const i = text.indexOf(sep, from);
      if (i < 0) break;
      const at = i + sep.length;
      if (at > 10 && at < text.length - 8) {
        const dist = Math.abs(at - mid);
        // Prefer earlier seps in the preferred list on equal distance.
        if (dist < bestDist) {
          bestDist = dist;
          bestAt = at;
        }
      }
      from = i + 1;
    }
    // Strong preference: if a high-priority sep lands within ~12 of mid, take it.
    if (bestAt >= 0 && preferred.indexOf(sep) <= 3 && bestDist <= 12) break;
  }

  if (bestAt <= 0) return text;
  return `${text.slice(0, bestAt).trimEnd()}\n${text.slice(bestAt).trimStart()}`;
}

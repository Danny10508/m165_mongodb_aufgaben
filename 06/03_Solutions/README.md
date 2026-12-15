# Lösungen Aufgabe 06
- 06/01: Löschzahlen 8 / 6 / 20 / 14 (Rest 52). Die Aufgabe nennt bei Staffel 10 «10 Filme»; da Schritt 2 bereits 4 Filme der Staffel 10 (Teile 7–10) gelöscht hat, sind es dann 6.
- 06/02: gelöscht wurde *Fifty Shades of Grey* (viele Votes, IMDb 4.2, 0 Auszeichnungen) – an einer Kopie in `mflix_demo`.
- 06/03: `replaceOne` scheitert mit Fehler 66, weil `_id` unveränderbar (immutable) ist; das Ersatzdokument setzt `_id: 9`, das bestehende Dokument hat aber eine ObjectId. Lösung: `_id` im Ersatzdokument weglassen.

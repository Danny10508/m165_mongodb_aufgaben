# Loesungen Aufgabe 05
- Martin & Sinatra: 4 Filme; Franzoesisch+Deutsch: 342; Meter >= 99: 346.
- Exakte Array-Suche [Italian,French] = 12, [French,Italian] = 18, $all = 257 (Abweichung zu den Aufgabenzahlen 14/21 wegen anderer Datensatz-Version). Exakt: Reihenfolge und genau diese zwei Elemente; $all: beliebige Reihenfolge, weitere Sprachen erlaubt.
- Paging: leere String-Ratings sortieren ueber Zahlen, deshalb Filter $type number; ohne _id als zweiten Sortierschluessel erschienen Filme auf mehreren Seiten doppelt.
- $elemMatch: siehe loesungen.js.

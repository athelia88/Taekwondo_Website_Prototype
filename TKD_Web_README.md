# Noël's Taekwondo – Schulprojekt

Statischer Prototyp der öffentlichen Startseite und des Mitgliederbereichs. Die Seite benötigt weder ein Backend noch eine Installation.

## Lokal öffnen

`index.html` direkt im Browser öffnen. Es ist kein lokaler Server erforderlich.

## Über GitHub Pages veröffentlichen

1. Alle Projektdateien in das GitHub-Repository übernehmen.
2. Unter **Settings → Pages** als Quelle **Deploy from a branch** wählen.
3. Den gewünschten Branch und den Ordner **/(root)** auswählen.
4. Speichern und den von GitHub angezeigten Pages-Link öffnen.

Die Anwendung verwendet nur relative Pfade, HTML, CSS und clientseitiges JavaScript. Hash-Routen wie `#login` und `#dashboard` benötigen keine Server-Konfiguration.

Das Favicon wird relativ aus `taekwondo-icon.png` geladen. Die Linkvorschau verweist auf `https://athelia88.github.io/taekwondo-icon.png`; die Bilddatei muss deshalb zusammen mit den übrigen Projektdateien veröffentlicht werden.

## Enthalten

- responsive Startseite im Stil der Referenzbilder
- eigenes Taekwondo-Favicon und Linkvorschau über Open-Graph-Metadaten
- sichtbares Profil-Icon mit Loginbereich
- aufklappbares Burger-Menü
- Angebots-, Trainingszeiten- und Kontaktbereich
- Schüler-Dashboard mit Trainingsanmeldung, Standortprüfung und Abmeldung
- interaktiver Monatskalender mit Standortmarkierungen und Tagesdetails
- dauerhaft gespeicherte An-, Ab- und Ummeldungen pro Trainingstag
- Unterseite für regelmässige Teilnahme mit Zeitraum, Wochentagen und gültigen Standorten
- Verwaltung längerer Abwesenheiten mit Überschneidungsprüfung, Bearbeiten, Löschen und Verlauf
- zentrale Mitteilungsübersicht mit Filtern, Lesestatus, Detailansicht und Dashboard-Zähler
- gemeinsame Teilnahme-Datenbasis für Dashboard, Kalender und spätere Trainersicht
- Synchronisierung von regelmässiger Teilnahme und Abwesenheiten mit Dashboard und Kalender
- Glocken- und Profilmenü sowie vier vorbereitete Dashboard-Bereiche
- vollständiges Trainer-Dashboard mit Teilnahmeübersicht, Trainingskalender, Mitteilungsverwaltung und Trainerprofil
- Spezialtrainings und Trainingsabsagen mit gemeinsamer Synchronisierung zur Schülersicht
- reine HTML-, CSS- und JavaScript-Dateien

## Demo-Anmeldung

- Schüler: `luca.simeon@example.com`
- Trainer: `bunni.kuhn@example.com`

Für beide Konten genügt im Prototyp ein beliebiges, nicht leeres Passwort. Die Anmeldung wird nur im Browser geprüft. Der Trainingsstatus wird lokal im Browser gespeichert. Alle Namen, Konten und internen Inhalte sind fiktive Demo-Daten.

## Lokale Demo-Daten

- `noels-taekwondo-participation`: Teilnahmestatus nach Datum für Dashboard, Kalender und Trainersicht
- `noels-taekwondo-absences`: längere Abwesenheiten als Liste mit `start`, `end` und optional `reason`
- `noels-taekwondo-regular-participation`: Zeitraum, Aktivierungsstatus und gewählte Trainingsorte pro Wochentag
- `noels-taekwondo-notifications`: gemeinsame Mitteilungsdaten für Schüler- und spätere Trainersicht
- `noels-taekwondo-notification-read-status`: persönlicher Gelesen-Status pro Demo-Konto
- `noels-taekwondo-training`: Kompatibilität mit der bestehenden nächsten Trainingseinheit
- `noels-taekwondo-special-trainings`: vom Trainer erstellte Spezialtrainings
- `noels-taekwondo-cancelled-trainings`: abgesagte Trainings mit optionalem Grund
- `noels-taekwondo-demo-member-participation`: Teilnahmestatus der fiktiven weiteren Trainingsmitglieder
- `noels-taekwondo-demo-member-absences`: längerfristige Abwesenheiten der fiktiven weiteren Trainingsmitglieder

Die Daten bleiben im jeweiligen Browserprofil und werden nicht an einen Server 
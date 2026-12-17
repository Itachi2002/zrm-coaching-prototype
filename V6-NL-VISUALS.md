# V6 – Nederlandse website & visuele details

- Alle vijf pagina's, navigatie, vragenlijst (inclusief foutmeldingen), FAQ, knoppen, toegankelijkheidslabels en HTML/OG/JSON-LD metadata in het Nederlands. Body & Beyond en Beyond Resolutions blijven merknamen.
- Outfit en de V5 scrollanimaties, parallax, marquee en toegankelijkheidsinstellingen behouden. Marquee-pauzeknop gebruikt de correcte CSS-property.
- Lokale SVG-lijniconen voor doelen, diensten, herkenbare problemen, stappen en formulierkeuzes. Eigen abstracte trainingsillustratie toegevoegd aan de PT-pagina; geen verzonnen klantfoto's of resultaten.
- Bestaande portraitfoto behouden. Nog aan te leveren: echte PT-foto, voor/na-foto's, reviews, locatie, kwalificatie en WhatsApp-contactgegevens.
- Vragenlijst blijft een studieprototype zonder opslag of verzending. Geen echte DM/CRM-integratie.
- 16 JS/JSX-bestanden gecontroleerd met TypeScript-parser; lokale imports aanwezig. npm ci --offline kon niet slagen wegens ontbrekende cache; productiebuild en browsertest niet uitgevoerd.
- GitHub Actions workflow ongewijzigd: automatisch bij push naar main, handmatig via workflow_dispatch. Maak eerst een aparte V6-branch, controleer de build voordat je publiceert.

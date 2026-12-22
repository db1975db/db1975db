#!/bin/bash
# Richtet die Aufmaß-App als echte iPhone-App ein (auf dem Mac ausführen).
# Voraussetzungen: Xcode (Mac App Store) und Node.js (nodejs.org).
set -e
cd "$(dirname "$0")"

# Node.js 24 oder neuer wird gebraucht
if ! command -v node >/dev/null 2>&1 || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 24 ]; then
  echo "Bitte zuerst Node.js (Version 24 oder neuer) installieren: https://nodejs.org → 'LTS' herunterladen."
  exit 1
fi
if ! xcode-select -p >/dev/null 2>&1; then
  echo "Bitte zuerst Xcode aus dem Mac App Store installieren und einmal öffnen."
  exit 1
fi

echo "1/5 Pakete installieren …"
npm install

echo "2/5 Web-App übernehmen …"
npm run www

if [ ! -d ios ]; then
  echo "3/5 iPhone-Projekt anlegen …"
  npx cap add ios
else
  echo "3/5 iPhone-Projekt ist schon da."
fi

echo "4/5 Berechtigungen eintragen (Bluetooth, Kamera, Fotos) …"
PLIST="ios/App/App/Info.plist"
setkey () { /usr/libexec/PlistBuddy -c "Set :$1 $2" "$PLIST" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :$1 string $2" "$PLIST"; }
setkey NSBluetoothAlwaysUsageDescription "Für die Übernahme der Messwerte vom Leica DISTO."
setkey NSCameraUsageDescription "Für Fotos von Räumen und Fassaden."
setkey NSPhotoLibraryUsageDescription "Um Fotos aus der Galerie zum Aufmaß hinzuzufügen."
setkey NSPhotoLibraryAddUsageDescription "Um Fotos und PDFs zu speichern."

echo "   App-Symbol erzeugen …"
npx capacitor-assets generate --ios --iconBackgroundColor '#c41e3a' || echo "   (App-Symbol übersprungen)"

echo "5/5 Abgleichen und Xcode öffnen …"
npx cap sync ios
npx cap open ios

echo ""
echo "Fertig. In Xcode:"
echo "  1. Links oben auf 'App' klicken → Reiter 'Signing & Capabilities' → bei 'Team' deine Apple-ID wählen."
echo "  2. iPhone per Kabel anschließen und oben als Ziel auswählen."
echo "  3. Auf ▶ (Run) klicken."

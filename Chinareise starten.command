#!/bin/bash
# Doppelklick startet die Chinareise – funktioniert auch ohne Internet (z. B. im Flugzeug).
cd "$(dirname "$0")"
PORT=5180
if ! lsof -i :$PORT >/dev/null 2>&1; then
  python3 -m http.server $PORT >/dev/null 2>&1 &
  sleep 1
fi
open "http://localhost:$PORT"
echo "🏮 Chinareise läuft auf http://localhost:$PORT"
echo "Dieses Fenster offen lassen. Zum Beenden: Fenster schließen oder Ctrl+C."
wait

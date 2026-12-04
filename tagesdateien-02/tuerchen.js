const ueberraschungen = [
    "Heute ist ein guter Tag, um jemandem ein Kompliment zu machen.",
  
    "Backe heute leckere Weihnachtsplätzchen!",
  
    "Schreibe jemandem eine liebe Weihnachtsnachricht.",
  
    "Mache es dir gemütlich und höre Weihnachtsmusik.",
  
    "Bastle eine kleine Weihnachtsdekoration.",
  
    "Trinke einen warmen Kakao und genieße den Tag.",
  
    "Schaue einen schönen Weihnachtsfilm.",
  
    "Überrasche jemanden mit einer kleinen Aufmerksamkeit.",
  
    `Wenn draußen leis die Flocken fallen,
  und Weihnachtslichter hell erstrahlen.
  Dann zieht ein Zauber durch die Zeit,
  und Herzen werden warm und weit.
  
  Ein Sternlein wacht am Himmelszelt,
  Frieden zieht ein in unsre Welt.
  Genieß den Glanz, den Kerzenschein –
  so schön kann Weihnachtsfreude sein.`,
  
    "Denke an drei Dinge, für die du dankbar bist.",
  
    "Lerne ein neues Weihnachtslied kennen.",
  
    "Mache einen kleinen Winterspaziergang.",
  
    `Kinderpunsch-Rezept 🍎
  
  Zutaten:
  • 500 ml Apfelsaft
  • 500 ml roter Traubensaft
  • 250 ml Früchtetee
  • 1 Orange
  • 1 Zimtstange
  • 2 Nelken
  
  Zubereitung:
  1. Brühe den Früchtetee auf.
  2. Gib Apfelsaft und Traubensaft dazu.
  3. Schneide die Orange in Scheiben und füge sie hinzu.
  4. Gib Zimtstange und Nelken dazu.
  5. Erwärme alles vorsichtig und lass es ziehen.
  6. Entferne die Gewürze und genieße den Punsch.
  
  Guten Appetit! 🎄
  Bitte lass einen Erwachsenen beim Erwärmen helfen.`,
  
    "Verpacke ein Geschenk besonders kreativ.",
  
    "Erzähle jemandem deinen schönsten Weihnachtsmoment.",
  
    "Male ein winterliches Bild.",
  
    "Lies eine schöne Weihnachtsgeschichte.",
  
    "Mache jemandem eine kleine Freude.",
  
    "Probiere ein neues Plätzchenrezept aus.",
  
    "Dekoriere einen kleinen Tannenzweig.",
  
    "Schicke liebe Grüße an einen Freund.",
  
    "Mache einen gemütlichen Spieleabend.",
  
    "Genieße einen ruhigen Moment mit Tee.",
  
    "Freue dich auf die gemeinsame Weihnachtszeit!",
  
    "Frohe Weihnachten! Hab einen wundervollen Tag!"
  ];
  
  const parameter = new URLSearchParams(window.location.search);
  const tag = Number(parameter.get("tag"));
  
  const titel = document.getElementById("titel");
  const ueberschrift = document.getElementById("ueberschrift");
  const nachricht = document.getElementById("nachricht");
  const symbol = document.getElementById("symbol");
  
  if (Number.isInteger(tag) && tag >= 1 && tag <= 24) {
  
    titel.textContent = `Türchen ${tag}`;
  
    if (tag === 9) {
      ueberschrift.textContent = "Ein Weihnachtsgedicht ✨";
      symbol.textContent = "❄️";
    } else if (tag === 13) {
      ueberschrift.textContent = "Kinderpunsch-Rezept 🍎";
      symbol.textContent = "☕";
      nachricht.classList.add("rezept");
    } else {
      ueberschrift.textContent = `Tag ${tag} 🎄`;
    }
  
    nachricht.textContent = ueberraschungen[tag - 1];
  
  } else {
  
    titel.textContent = "Kein Türchen gefunden";
    ueberschrift.textContent = "Ups!";
    nachricht.textContent =
      "Bitte öffne ein Türchen über den Adventskalender.";
  
  }
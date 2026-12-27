// Hier passt du alles an, was sich ändert.
window.STOROLAB = {
  formularKey: "0c7f9e5e-d8d8-4749-9420-0a2a82e20dce",   // Öffentlicher Access Key von web3forms.com. Leitet Anfragen weiter, ohne die E-Mail-Adresse zu zeigen.
  captchaKey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2",    // Öffentlicher hCaptcha-Schlüssel von Web3Forms (Gratis-Plan)
  impressum: "eifachbuenzli@gmail.com",   // Steht öffentlich im Footer
  // Pakete: "preis" gross auf dem Einzahlungsschein, "knopf" in der Auswahl, "zusatz" direkt unter dem Preis
  pakete: [
    { name: "Clip",               knopf: "CHF 150",    preis: "CHF 150",    zusatz: "Einführungspreis für die ersten 5 Aufträge, danach CHF 250", drin: "15 bis 30 Sekunden, eigene Idee, Entwurf und einmalige Überarbeitung" },
    { name: "Clip + personalisierter Song",      knopf: "CHF 390",    preis: "CHF 390",    zusatz: "", drin: "Alles vom Clip, dazu ein persönliches Lied auf Mundart" },
    { name: "Firmen", knopf: "auf Anfrage", preis: "Auf Anfrage", zusatz: "", drin: "Alles vom Clip, dazu die Nutzung für eure Werbung" }
  ],
  instagram: "eifachbuenzli",
  // Beispielvideos vom Instagram-Kanal. "reel" ist der Teil aus dem Link: instagram.com/reel/HIER/
  // Titelbild in den Ordner "bilder" legen, Name = reel + ".jpg". Reihenfolge und Anzahl sind frei.
  // Nur Reels mit Original-Audio laufen direkt auf der Seite. Mit Instagram-Musik öffnen sie sich auf Instagram.
  vorne: "DhGLT79R6Kh",   // Dieses Video steht gross zuoberst
  beispiele: [
    { reel: "DhNJ0iihZqd", titel: "Beim Schneeschaufeln" },
    { reel: "DcRMuZwN9uC", titel: "Im Militär" },
    { reel: "DhGLT79R6Kh", titel: "Gemeinde\u00adversammlung" },
    { reel: "DcMmVE7RB5x", titel: "Auf dem Balkon" },
    { reel: "DhF7K-JRBjX", titel: "Auf dem Dorfplatz" },
    { reel: "DcWhzIFNQ3m", titel: "In Bern nur no Tempo 20" },
    { reel: "Dhaoi-5hIY5", titel: "In der Beiz" },
    { reel: "DhKW5zZNnCH", titel: "Auf der Piste" }
  ]
};

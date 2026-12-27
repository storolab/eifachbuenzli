{
const K = window.STOROLAB, $ = id => document.getElementById(id);

// Videos: Titelbild liegt bei uns, Instagram wird erst nach dem Klick geladen
const film = $("film"), igLink = id => `https://www.instagram.com/reel/${id}/`;
document.querySelectorAll(".ig").forEach(a => { a.href = `https://www.instagram.com/${K.instagram}/`; });
const kachel = (b, ziel) => {
  const k = document.createElement("button"), r = document.createElement("span"), i = document.createElement("img"), t = document.createElement("strong");
  k.className = "film"; k.type = "button"; r.className = "bild"; i.src = `bilder/${b.reel}.jpg`; i.alt = ""; i.loading = "lazy"; i.onerror = () => { r.classList.add("leer"); r.textContent = "#Eifach Bünzli"; }; t.textContent = b.titel;
  k.setAttribute("aria-label", `Video abspielen: ${b.titel}`); r.append(i); k.append(r, t); ziel.append(k);
  k.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = igLink(b.reel) + "embed/"; f.title = b.titel; f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"; f.allowFullscreen = true;
    $("film-titel").textContent = b.titel; $("film-link").href = igLink(b.reel); $("rahmen").replaceChildren(f); film.showModal();
  });
};
K.beispiele.forEach(b => kachel(b, $("strip")));
kachel(K.beispiele.find(b => b.reel === "DhF7K-JRBjX") || K.beispiele[0], $("vorne"));
film.addEventListener("close", () => $("rahmen").replaceChildren());
film.addEventListener("click", e => { if (e.target === film) film.close(); });
$("film-zu").addEventListener("click", () => film.close());

// Preise
K.pakete.forEach((p, i) => {
  const k = document.createElement("div"), t = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; e.textContent = text; k.append(e); return e; };
  k.className = "karte"; t("h3", "", p.name); t("p", "zahl", p.preis); t("p", "zusatz", p.zusatz); t("p", "drin", p.drin);
  const a = t("a", "btn", p.preis.startsWith("Auf") ? "Offerte anfragen" : "Dieses Video anfragen"); a.href = "#anfrage"; a.addEventListener("click", () => { $("fart").selectedIndex = i; });
  $("karten").append(k); $("fart").insertBefore(new Option(p.name), $("fart").lastElementChild);
});
$("fart").selectedIndex = 0;

// Geranien
let g = "";
for (let i = 0; i < 11; i++) { const x = 118 + i * 28.5, y = 350 - (i % 3) * 9; g += `<circle cx="${x}" cy="362" r="19" fill="#0a8a60"/><circle cx="${x}" cy="${y}" r="15" fill="${i % 2 ? "#f3201a" : "#ff4f7d"}"/><circle cx="${x + 9}" cy="${y - 10}" r="9" fill="${i % 2 ? "#ff5a4a" : "#f3201a"}"/>`; }
$("ger").innerHTML = g;

// Nachbarin
let letzte = "";
const lachen = () => {
  const v = +$("laut").value / 100, s = v < .12 ? 0 : v < .4 ? 1 : v < .68 ? 2 : v < .93 ? 3 : 4;
  const satz = ["", "Hallo?", "Gaht’s no?", "Ich lüte de Verwaltig aa!", "Hahaha, das isch ja de Hansruedi!"][s];
  $("fenster").dataset.s = s;
  if (satz !== letzte) $("sagt").textContent = letzte = satz;
  $("laut").setAttribute("aria-valuetext", satz || "Fenster zu");
  $("ll").style.transform = $("lr").style.transform = `scaleX(${1 - 1.85 * Math.min(1, Math.max(0, (v - .08) / .4))})`;
  $("frau").style.transform = `translateY(${150 * (1 - Math.min(1, v / .5)) - 28 * Math.max(0, v - .5)}px)`;
};
$("laut").addEventListener("input", lachen); lachen();

// Captcha: hCaptcha wird erst geladen, wenn jemand das Formular benutzt
let captcha = null, captchaStand = "";
const ladeCaptcha = () => {
  if (captchaStand || !K.formularKey) return;
  captchaStand = "lädt"; $("captcha").textContent = "Captcha wird geladen …";
  window.captchaBereit = () => {
    $("captcha").textContent = "";
    captcha = hcaptcha.render("captcha", { sitekey: K.captchaKey, callback: () => { $("ok").textContent = ""; } });
    captchaStand = "bereit";
  };
  const s = document.createElement("script");
  s.src = "https://js.hcaptcha.com/1/api.js?onload=captchaBereit&render=explicit&hl=de"; s.async = true;
  s.onerror = () => { captchaStand = ""; s.remove(); $("captcha").textContent = "Das Captcha konnte nicht geladen werden. Prüft euren Werbeblocker oder schreibt uns direkt per E-Mail, die Adresse steht ganz unten."; };
  document.head.append(s);
};
$("af").addEventListener("focusin", ladeCaptcha);

$("af").addEventListener("submit", async e => {
  e.preventDefault();
  let token = "";
  if (K.formularKey) {
    ladeCaptcha();
    token = captchaStand === "bereit" ? hcaptcha.getResponse(captcha) : "";
    if (!token) { $("ok").textContent = "Bitte zuerst das Captcha über dem Knopf bestätigen."; return; }
  }
  const daten = { Name: $("fname").value, "E-Mail": $("fmail").value, Wunsch: $("fart").value, Nachricht: $("ftext").value };
  if (K.formularKey) {
    $("senden").disabled = true; $("ok").textContent = "Wird gesendet …";
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: K.formularKey, subject: `Videoanfrage: ${daten.Wunsch}`, from_name: "#Eifach Bünzli", replyto: daten["E-Mail"], botcheck: $("fweb").checked, "h-captcha-response": token, ...daten })
      });
      if (!r.ok || !(await r.json()).success) throw 0;
      $("af").reset(); $("ok").textContent = "Danke, eure Anfrage ist angekommen. Ihr bekommt die Antwort per E-Mail.";
      return;
    } catch { $("ok").textContent = "Das Senden hat nicht geklappt. Eure Angaben sind noch da, versucht es bitte nochmals."; return; }
    finally { $("senden").disabled = false; hcaptcha.reset(captcha); }
  }
  try { await navigator.clipboard.writeText(Object.entries(daten).map(x => x.join(": ")).join("\n")); $("ok").textContent = "Anfrage kopiert. Das direkte Senden folgt bald."; }
  catch { $("ok").textContent = "Das direkte Senden folgt bald."; }
});

const mail = document.createElement("a");
mail.href = `mailto:${K.impressum}`; mail.textContent = K.impressum;
$("imp").append("Impressum: #Eifach Bünzli, ", mail);
}

{
const K = window.STOROLAB, $ = id => document.getElementById(id);

// Hausruhe: Schweizer Zeit bestimmt Uhr, Nachtmodus und was die Nachbarin sagt
const zeit = () => {
  const t = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const min = +t.hour * 60 + +t.minute;
  return { text: `${t.hour}:${t.minute}`, min, sonntag: t.weekday === "Sun", nacht: min >= 1320 || min < 420, mittag: min >= 720 && min < 780 };
};
let vonHand = null;
const istNacht = () => vonHand ?? zeit().nacht;
const uhr = () => {
  const z = zeit(), bis = (z.min < 720 ? 720 : 1320) - z.min, h = Math.floor(bis / 60), m = bis % 60;
  const rest = [h && `${h} Std.`, m && `${m} Min.`].filter(Boolean).join(" ");
  $("uhr").innerHTML = istNacht() ? `${z.text}, Nachtruhe` : z.mittag ? `${z.text}, Mittagsruhe` : z.nacht ? `${z.text}, Tagbetrieb` : `${z.text}, noch ${rest}<i style="font-style:normal"> laut lachen</i>`;
  document.documentElement.classList.toggle("nacht", istNacht());
};
$("uhr").addEventListener("click", () => { vonHand = !istNacht(); uhr(); lachen(); });

// Geranien
let g = "";
for (let i = 0; i < 11; i++) { const x = 118 + i * 28.5, y = 350 - (i % 3) * 9; g += `<circle cx="${x}" cy="362" r="19" fill="#0a8a60"/><circle cx="${x}" cy="${y}" r="15" fill="${i % 2 ? "#f3201a" : "#ff4f7d"}"/><circle cx="${x + 9}" cy="${y - 10}" r="9" fill="${i % 2 ? "#ff5a4a" : "#f3201a"}"/>`; }
$("ger").innerHTML = g;

// Lachregler
const stufen = ["Bibliothek", "Zimmerlautstärke", "Treppenhaus", "Ganzes Quartier", "Bis ins Nachbardorf"];
let letzte = "";
function lachen() {
  const v = +$("laut").value / 100, s = v < .12 ? 0 : v < .4 ? 1 : v < .68 ? 2 : v < .93 ? 3 : 4, z = zeit();
  const mahnung = istNacht() ? "S isch Nachtrueh!" : z.mittag ? "S isch Mittagsrueh!" : z.sonntag ? "Am Sunntig?!" : "Gaht’s no?";
  const satz = ["", "Hallo?", mahnung, "Ich lüte de Verwaltig aa!", "Hahaha, das isch ja de Hansruedi!"][s];
  $("fenster").dataset.s = s;
  if (satz !== letzte) $("sagt").textContent = letzte = satz;
  $("stufe").textContent = stufen[s];
  $("laut").setAttribute("aria-valuetext", stufen[s]);
  const auf = Math.min(1, Math.max(0, (v - .08) / .4)), x = 1 - 1.85 * auf;
  $("ll").style.transform = $("lr").style.transform = `scaleX(${x})`;
  $("frau").style.transform = `translateY(${150 * (1 - Math.min(1, v / .5)) - 14 * Math.max(0, v - .5) * 2}px)`;
  const ha = $("ha"), n = 2 + Math.round(v * 4), wort = (s ? "ha" : "hi").repeat(n);
  if (ha.textContent !== wort) ha.innerHTML = [...wort].map(c => `<span>${c}</span>`).join("");
  ha.style.fontWeight = Math.round(200 + 700 * v); ha.style.fontStretch = `${50 + 100 * v}%`; ha.style.fontSize = "100px"; ha.classList.remove("laut");
  const breit = [...ha.children].reduce((a, e) => a + e.getBoundingClientRect().width, 0);
  ha.style.fontSize = Math.min(ha.clientWidth / breit * 97, ha.clientHeight * (.55 + .75 * v)) + "px";
  if (ha.scrollWidth > ha.clientWidth) ha.style.fontSize = parseFloat(ha.style.fontSize) * ha.clientWidth / ha.scrollWidth * .97 + "px";
  ha.classList.toggle("laut", s > 2);
}
$("laut").addEventListener("input", lachen);
addEventListener("resize", lachen);
uhr(); lachen(); document.fonts.load("800 40px Anybody").then(() => requestAnimationFrame(lachen));
setInterval(uhr, 20000);

// Videos: Titelbild liegt bei uns, Instagram wird erst nach dem Klick geladen
const film = $("film"), igLink = id => `https://www.instagram.com/reel/${id}/`;
document.querySelectorAll(".ig").forEach(a => { a.href = `https://www.instagram.com/${K.instagram}/`; });
K.beispiele.forEach(b => {
  const k = document.createElement("button"), r = document.createElement("span"), i = document.createElement("img"), t = document.createElement("strong");
  k.className = "film"; k.type = "button"; r.className = "bild"; i.src = `bilder/${b.reel}.jpg`; i.alt = ""; i.loading = "lazy"; t.textContent = b.titel;
  k.setAttribute("aria-label", `Video abspielen: ${b.titel}`); r.append(i); k.append(r, t); $("strip").append(k);
  k.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = igLink(b.reel) + "embed/"; f.title = b.titel; f.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"; f.allowFullscreen = true;
    $("film-titel").textContent = b.titel; $("film-link").href = igLink(b.reel); $("rahmen").replaceChildren(f); film.showModal();
  });
});
film.addEventListener("close", () => $("rahmen").replaceChildren());
film.addEventListener("click", e => { if (e.target === film) film.close(); });
$("film-zu").addEventListener("click", () => film.close());
$("strip").addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && e.target === $("strip")) { e.preventDefault(); $("strip").scrollBy({ left: d * 340, behavior: "smooth" }); } });

// Pakete
const zeigePaket = i => {
  const p = K.pakete[i];
  $("betrag").textContent = p.preis; $("zusatz").textContent = p.zusatz; $("drin").textContent = p.drin; $("fart").selectedIndex = i;
};
K.pakete.forEach((p, i) => {
  const l = document.createElement("label"), r = document.createElement("input"), n = document.createElement("span"), b = document.createElement("b");
  r.type = "radio"; r.name = "paket"; r.checked = !i; r.addEventListener("change", () => zeigePaket(i));
  n.textContent = p.name; b.textContent = p.knopf; l.append(r, n, b); $("pakete").append(l);
  $("fart").insertBefore(new Option(p.name), $("fart").lastElementChild);
});
zeigePaket(0);

// Anfrage: geht über den Formulardienst an uns. Ohne Key oder bei einem Fehler lässt sich der Text kopieren.
if (K.formularKey) $("senden").textContent = "Anfrage senden";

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
  const d = $("fdatum").value.split("-").reverse().join(".") || "offen";
  const daten = { Name: $("fname").value, "E-Mail": $("fmail").value, "Verein/Betrieb/Paar": $("fverein").value || "-", Anlass: $("fanlass").value, Datum: d, Wunsch: $("fart").value, Nachricht: $("ftext").value || "-" };
  if (K.formularKey) {
    $("senden").disabled = true; $("ok").textContent = "Wird gesendet …";
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: K.formularKey, subject: `Videoanfrage: ${daten.Anlass}`, from_name: "#Eifach Bünzli", replyto: daten["E-Mail"], botcheck: $("fweb").checked, "h-captcha-response": token, ...daten })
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

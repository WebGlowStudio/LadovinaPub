(() => {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "Zatvori meni" : "Otvori meni");
  }
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const filters = document.querySelectorAll(".filter");
  const events = document.querySelectorAll(".event");
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filters.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      events.forEach((ev) => {
        ev.hidden = !(f === "sve" || ev.dataset.type === f);
      });
    });
  });

  const questions = [
    { q: "Koji sastojak pivu daje gorčinu i karakterističnu aromu?", a: ["So", "Hmelj", "Karamel šećer"], c: 1, fact: "Hmelj donosi gorčinu, miris i pomaže da se pivo duže očuva." },
    { q: "Šta znači skraćenica IPA?", a: ["Irish Pale Ale", "Imperial Porter Ale", "India Pale Ale"], c: 2, fact: "India Pale Ale je svetlo, hmeljasto pivo koje se pročulo u 19. veku." },
    { q: "Koji stil je tamno pivo sa notama kafe, čokolade i prženog slada?", a: ["Stout", "Pilsner", "Wheat beer"], c: 0, fact: "Stout se pravi od prženog slada, pa ima tamnu boju i pun ukus." },
    { q: "Bavarski zakon o čistoći piva iz 1516. navodi vodu, ječam i…", a: ["Kukuruz", "Med", "Hmelj"], c: 2, fact: "Reinheitsgebot iz 1516. pominje vodu, ječam i hmelj. Kvasac je dodat kasnije, kad je njegova uloga postala jasna." },
    { q: "Kvasac u pivu pretvara šećer iz slada u…", a: ["Samo so", "Alkohol i ugljen-dioksid", "Samo boju"], c: 1, fact: "Bez vrenja nema alkohola ni mehurića. Kvasac radi taj posao." },
    { q: "Lager piva se, u odnosu na ejlove, obično…", a: ["Vreju na nižoj temperaturi i duže odležavaju", "Peku u rerni", "Prave bez vode"], c: 0, fact: "Lager kvasac radi na hladnijem i pivo zatim odležava, pa je ukus čistiji." },
    { q: "Na kojoj temperaturi se najčešće služi lager?", a: ["Oko 18–22 °C", "Iznad 40 °C", "Oko 4–7 °C"], c: 2, fact: "Lager voli hladnije služenje. Jači ejlovi se često služe malo topliji, da se oseti aroma." },
    { q: "Od čega se pravi pšenično pivo, kao vajsbir?", a: ["Samo od pirinča", "Od pšenice, uz ječmeni slad", "Od grožđa"], c: 1, fact: "Pšenično pivo ima veći udeo pšeničnog slada, pa je često mutnije i osvežavajuće." },
    { q: "Čemu služi pena na čaši piva?", a: ["Čuva aromu i usporava gubitak mehurića", "Samo je ukras bez uloge", "Hladi čašu spolja"], c: 0, fact: "Dobra pena zadržava miris hmelja i slada i štiti pivo od brzog izduvavanja." },
    { q: "Koliko vrsta točenog piva ima Ladovina?", a: ["8", "24", "12"], c: 1, fact: "Ladovina na Banovom brdu nudi 24 vrste točenog piva, kraft i lager." }
  ];

  let qi = 0, score = 0, locked = false;
  const progress = document.getElementById("quizProgress");
  const bar = document.getElementById("quizBar");
  const scoreEl = document.getElementById("quizScore");
  const qEl = document.getElementById("quizQ");
  const answers = document.getElementById("quizAnswers");
  const fact = document.getElementById("quizFact");
  const next = document.getElementById("quizNext");
  const body = document.getElementById("quizBody");
  const end = document.getElementById("quizEnd");

  function renderQ() {
    locked = false;
    const item = questions[qi];
    progress.textContent = "Pitanje " + (qi + 1) + " / 10";
    bar.style.width = ((qi + 1) / 10 * 100) + "%";
    scoreEl.textContent = "Tačno: " + score;
    qEl.textContent = item.q;
    answers.innerHTML = "";
    fact.hidden = true;
    next.hidden = true;
    item.a.forEach((text, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "answer";
      b.textContent = text;
      b.addEventListener("click", () => choose(idx, b));
      answers.appendChild(b);
    });
  }
  function choose(idx, btn) {
    if (locked) return;
    locked = true;
    const item = questions[qi];
    const buttons = [...answers.querySelectorAll("button")];
    buttons.forEach((b) => { b.disabled = true; });
    if (idx === item.c) {
      score += 1;
      btn.classList.add("correct");
    } else {
      btn.classList.add("wrong");
      buttons[item.c].classList.add("correct");
    }
    scoreEl.textContent = "Tačno: " + score;
    fact.hidden = false;
    fact.textContent = item.fact;
    next.hidden = false;
    next.textContent = qi === questions.length - 1 ? "Pogledaj rezultat" : "Sledeće pitanje";
  }
  function finish() {
    body.hidden = true;
    end.hidden = false;
    progress.textContent = "Kraj kviza";
    bar.style.width = "100%";
    document.getElementById("quizFinal").textContent = score + " / 10";
    let rank = "Početnik na šanku";
    let text = "Dobar početak. Sledeća tura pitanja ide lakše uz hladno pivo.";
    if (score >= 8) { rank = "Majstor točilice"; text = "Znaš hmelj, slad i temperaturu. Ekipa može da te prijavi za sto."; }
    else if (score >= 5) { rank = "Poznavalac hmelja"; text = "Solidno znanje. Još malo pa si majstor točilice."; }
    document.getElementById("quizRank").textContent = rank;
    document.getElementById("quizRankText").textContent = text;
  }
  next.addEventListener("click", () => {
    if (qi >= questions.length - 1) finish();
    else { qi += 1; renderQ(); }
  });
  document.getElementById("quizAgain").addEventListener("click", () => {
    qi = 0; score = 0;
    end.hidden = true;
    body.hidden = false;
    renderQ();
  });
  renderQ();

  const eq = document.getElementById("eq");
  const bars = [];
  for (let i = 0; i < 16; i++) {
    const barEl = document.createElement("i");
    eq.appendChild(barEl);
    bars.push(barEl);
  }
  const micBtn = document.getElementById("micBtn");
  const micLabel = document.getElementById("micLabel");
  const demoBtn = document.getElementById("demoBtn");
  const meterFill = document.getElementById("meterFill");
  const meterName = document.getElementById("meterName");
  const status = document.getElementById("micStatus");
  const promptText = document.getElementById("promptText");
  const prompts = [
    "Predlog: „Ružo rumena“ — lagano, za ceo sto.",
    "Predlog: „Đurđevdan“ — kad ekipa već zna refren.",
    "Predlog: neki stari rok hit, pa svi uglas.",
    "Predlog: „Lipe cvatu“ — tiše, pa glasnije na bis.",
    "Predlog: kafanska pesma koju zna i komšijski sto."
  ];
  let pi = 0;
  document.getElementById("promptBtn").addEventListener("click", () => {
    pi = (pi + 1) % prompts.length;
    promptText.textContent = prompts[pi];
  });

  let audioCtx = null, analyser = null, stream = null, raf = 0, mode = "off", demoTimer = 0, demoLevel = 0.15;

  function setMeter(level) {
    const pct = Math.max(6, Math.min(100, Math.round(level * 100)));
    meterFill.style.width = pct + "%";
    if (level < 0.28) meterName.textContent = "Zagrevanje";
    else if (level < 0.62) meterName.textContent = "Kafanski štimung";
    else meterName.textContent = "Bis! Tura za ceo sto 🍻";
  }
  function drawIdle() {
    bars.forEach((b, i) => { b.style.height = (8 + (i % 3) * 3) + "px"; });
    setMeter(0.08);
  }
  function loopMic() {
    if (!analyser || mode !== "mic") return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    let sum = 0;
    const step = Math.floor(data.length / bars.length);
    bars.forEach((b, i) => {
      const v = data[i * step] / 255;
      sum += v;
      b.style.height = Math.max(8, Math.round(v * 74)) + "px";
    });
    setMeter(sum / bars.length * 1.6);
    raf = requestAnimationFrame(loopMic);
  }
  function loopDemo() {
    if (mode !== "demo") return;
    demoLevel = 0.25 + Math.abs(Math.sin(Date.now() / 420)) * 0.55;
    bars.forEach((b, i) => {
      const v = 0.2 + Math.abs(Math.sin(Date.now() / 180 + i * 0.55)) * demoLevel;
      b.style.height = Math.max(8, Math.round(v * 70)) + "px";
    });
    setMeter(demoLevel);
    raf = requestAnimationFrame(loopDemo);
  }
  function stopAll() {
    mode = "off";
    cancelAnimationFrame(raf);
    if (stream) { stream.getTracks().forEach((t) => t.stop()); stream = null; }
    if (audioCtx) { audioCtx.close().catch(() => {}); audioCtx = null; }
    analyser = null;
    micBtn.setAttribute("aria-pressed", "false");
    micLabel.textContent = "Zapevaj uživo";
    demoBtn.textContent = "Probaj bez mikrofona";
    drawIdle();
  }
  async function startMic() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      status.textContent = "Mikrofon nije dostupan. Pokrećem probu bez mikrofona.";
      startDemo();
      return;
    }
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const src = audioCtx.createMediaStreamSource(stream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      mode = "mic";
      micBtn.setAttribute("aria-pressed", "true");
      micLabel.textContent = "Zaustavi";
      status.textContent = "Mikrofon je uključen. Zapevaj — trake prate tvoj glas.";
      loopMic();
    } catch (err) {
      status.textContent = "Mikrofon nije dozvoljen. Možeš da probaš bez mikrofona.";
      startDemo();
    }
  }
  function startDemo() {
    stopAll();
    mode = "demo";
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [196, 246.94, 293.66, 392];
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.025;
      osc.connect(gain).connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 8);
    });
    demoBtn.textContent = "Zaustavi probu";
    status.textContent = "Demo režim: tihi akustični akord i animirani ekvilajzer.";
    loopDemo();
    demoTimer = window.setTimeout(() => { if (mode === "demo") stopAll(); }, 8000);
  }
  micBtn.addEventListener("click", () => {
    if (mode === "mic") { stopAll(); status.textContent = "Mikrofon je isključen."; }
    else { stopAll(); startMic(); }
  });
  demoBtn.addEventListener("click", () => {
    if (mode === "demo") { stopAll(); status.textContent = "Proba je zaustavljena."; }
    else startDemo();
  });
  drawIdle();
})();

"use strict";
const $ = (s) => document.querySelector(s);

/* ---------- DATE ---------- */
const EVENTS = [
  {y:"~200 î.Hr.",t:"Cuju în China",d:"Jucătorii loveau cu piciorul o minge de piele, țintind o deschidere. Este unul dintre cei mai vechi strămoși ai fotbalului.",c:"origini"},
  {y:"Evul Mediu",t:"Fotbalul satelor din Anglia",d:"Sate întregi se băteau pentru o minge, iar regii au interzis jocul de mai multe ori.",c:"origini"},
  {y:"1863",t:"Se înființează Football Association",d:"La Londra se stabilesc reguli comune și fotbalul se separă de rugby.",c:"organizare"},
  {y:"1872",t:"Primul meci internațional oficial",d:"Scoția și Anglia termină 0–0 la Glasgow.",c:"organizare"},
  {y:"1888",t:"Football League",d:"Primul campionat de ligă profesionist, cu 12 cluburi engleze.",c:"organizare"},
  {y:"1904",t:"Se fondează FIFA",d:"Șapte federații se întâlnesc la Paris și înființează organizația mondială a fotbalului.",c:"organizare"},
  {y:"1930",t:"Prima Cupă Mondială",d:"Uruguay găzduiește 13 echipe, printre care România, și câștigă finala cu Argentina, 4–2.",c:"mondial"},
  {y:"1955",t:"Cupa Campionilor Europeni",d:"Începe competiția campioanelor naționale. Real Madrid câștigă primele cinci ediții.",c:"modern"},
  {y:"1958",t:"Pelé, campion mondial la 17 ani",d:"Brazilia ia primul titlu mondial, în Suedia.",c:"mondial"},
  {y:"1986",t:"Steaua, campioana Europei",d:"Steaua București câștigă Cupa Campionilor Europeni la Sevilla, după penalty-uri cu Barcelona.",c:"local"},
  {y:"1992",t:"Premier League și Liga Campionilor",d:"Fotbalul intră în era televiziunii și a banilor mari.",c:"modern"},
  {y:"1994",t:"România în sferturi la Cupa Mondială",d:"Generația lui Hagi o învinge pe Argentina cu 3–2 și pierde cu Suedia la penalty-uri.",c:"local"},
  {y:"1995",t:"Cazul Bosman",d:"Jucătorii din UE pot pleca liber când li se termină contractul.",c:"modern"},
  {y:"2018",t:"VAR la Cupa Mondială",d:"Arbitrajul video apare la un turneu final. Franța câștigă în Rusia.",c:"mondial"},
  {y:"2021",t:"Sheriff Tiraspol – Real Madrid 2–1",d:"Echipa din Moldova câștigă pe Bernabéu, la debutul în grupele Ligii Campionilor.",c:"local"},
  {y:"2022",t:"Cupa Mondială din Qatar",d:"Prima ediție jucată iarna. Argentina câștigă, cu Messi căpitan.",c:"mondial"},
  {y:"2026",t:"Cupa Mondială cu 48 de echipe",d:"Prima ediție organizată de trei țări: SUA, Canada și Mexic.",c:"mondial"}
];
const CATS = [["toate","Toate"],["origini","Origini"],["organizare","Organizare"],["mondial","Cupe Mondiale"],["modern","Fotbalul modern"],["local","România și Moldova"]];

const WC = [
  [1930,"Uruguay","Uruguay","Argentina","4–2"],[1934,"Italia","Italia","Cehoslovacia","2–1"],
  [1938,"Franța","Italia","Ungaria","4–2"],[1950,"Brazilia","Uruguay","Brazilia","2–1*"],
  [1954,"Elveția","Germania","Ungaria","3–2"],[1958,"Suedia","Brazilia","Suedia","5–2"],
  [1962,"Chile","Brazilia","Cehoslovacia","3–1"],[1966,"Anglia","Anglia","Germania","4–2"],
  [1970,"Mexic","Brazilia","Italia","4–1"],[1974,"Germania","Germania","Olanda","2–1"],
  [1978,"Argentina","Argentina","Olanda","3–1"],[1982,"Spania","Italia","Germania","3–1"],
  [1986,"Mexic","Argentina","Germania","3–2"],[1990,"Italia","Germania","Argentina","1–0"],
  [1994,"SUA","Brazilia","Italia","0–0 (3–2 d.l.d.)"],[1998,"Franța","Franța","Brazilia","3–0"],
  [2002,"Coreea de Sud și Japonia","Brazilia","Germania","2–0"],[2006,"Germania","Italia","Franța","1–1 (5–3 d.l.d.)"],
  [2010,"Africa de Sud","Spania","Olanda","1–0"],[2014,"Brazilia","Germania","Argentina","1–0"],
  [2018,"Rusia","Franța","Croația","4–2"],[2022,"Qatar","Argentina","Franța","3–3 (4–2 d.l.d.)"]
].map(([y,host,w,r,s]) => ({y,host,w,r,s}));

const PEOPLE = [
  ["Pelé","jucatori","Brazilia","Atacant · 1940–2022",["Singurul jucător cu trei titluri mondiale: 1958, 1962, 1970.","A debutat la Cupa Mondială la 17 ani."]],
  ["Diego Maradona","jucatori","Argentina","Mijlocaș ofensiv · 1960–2020",["Căpitanul Argentinei campioane mondiale în 1986.","A făcut din Napoli o echipă de campionat."]],
  ["Lionel Messi","jucatori","Argentina","Atacant · n. 1987",["Campion mondial în 2022, la Qatar.","Are opt Baloane de Aur."]],
  ["Cristiano Ronaldo","jucatori","Portugalia","Atacant · n. 1985",["Campion european cu Portugalia în 2016.","A câștigat Liga Campionilor de cinci ori."]],
  ["Ronaldo Nazário","jucatori","Brazilia","Atacant · n. 1976 · „Fenomenul”",["Campion mondial în 2002, cu 8 goluri la turneu.","Balonul de Aur în 1997 și 2002."]],
  ["Ronaldinho","jucatori","Brazilia","Mijlocaș ofensiv · n. 1980",["Campion mondial în 2002.","Balonul de Aur în 2005, la Barcelona."]],
  ["Zinedine Zidane","jucatori","Franța","Mijlocaș · n. 1972",["A marcat de două ori în finala Cupei Mondiale din 1998.","Balonul de Aur în 1998."]],
  ["Johan Cruyff","jucatori","Olanda","Atacant · 1947–2016",["Figura centrală a „fotbalului total”.","Trei Baloane de Aur: 1971, 1973, 1974."]],
  ["Franz Beckenbauer","jucatori","Germania","Fundaș · 1945–2024 · „Kaiser”",["Campion mondial ca jucător în 1974 și ca antrenor în 1990.","A schimbat rolul fundașului, devenit libero ofensiv."]],
  ["Michel Platini","jucatori","Franța","Mijlocaș · n. 1955",["Trei Baloane de Aur la rând: 1983, 1984, 1985.","9 goluri la Euro 1984, câștigat de Franța."]],
  ["Paolo Maldini","jucatori","Italia","Fundaș · n. 1968",["A jucat toată cariera la AC Milan.","Cinci Ligi ale Campionilor."]],
  ["Andrés Iniesta","jucatori","Spania","Mijlocaș · n. 1984",["Golul din finala Cupei Mondiale 2010.","Campion european în 2008 și 2012."]],
  ["Kylian Mbappé","jucatori","Franța","Atacant · n. 1998",["Campion mondial în 2018.","Hat-trick în finala din 2022."]],
  ["Luka Modrić","jucatori","Croația","Mijlocaș · n. 1985",["Balonul de Aur în 2018.","A dus Croația în finala Cupei Mondiale din 2018."]],
  ["Gheorghe Hagi","jucatori","România","Mijlocaș ofensiv · n. 1965",["Liderul generației din 1994, cu sferturi la Cupa Mondială.","A jucat la Steaua, Real Madrid, Barcelona și Galatasaray."]],

  ["Lev Yashin","portari","URSS","Portar · 1929–1990",["Singurul portar care a câștigat Balonul de Aur (1963).","Era numit „Păianjenul Negru”."]],
  ["Gianluigi Buffon","portari","Italia","Portar · n. 1978",["Campion mondial în 2006.","A jucat la Parma și la Juventus."]],
  ["Manuel Neuer","portari","Germania","Portar · n. 1986",["Campion mondial în 2014.","A popularizat stilul de „portar-libero”."]],
  ["Iker Casillas","portari","Spania","Portar · n. 1981",["Campion european în 2008 și 2012, campion mondial în 2010.","Căpitan la Real Madrid."]],
  ["Emiliano Martínez","portari","Argentina","Portar · n. 1992",["A apărat decisiv în finala Cupei Mondiale din 2022.","A primit Mănușa de Aur la turneul din Qatar."]],
  ["Helmuth Duckadam","portari","România","Portar · n. 1959",["A apărat toate cele patru penalty-uri ale Barcelonei în finala din 1986.","Eroul Stelei la Sevilla."]],

  ["Alex Ferguson","antrenori","Scoția","Antrenor · n. 1941",["Manchester United, 1986–2013.","13 titluri în Premier League."]],
  ["Arsène Wenger","antrenori","Franța","Antrenor · n. 1949",["Arsenal, 1996–2018.","Sezonul 2003–04 fără nicio înfrângere în Premier League."]],
  ["Pep Guardiola","antrenori","Spania","Antrenor · n. 1971",["Cu Barcelona a câștigat șase trofee într-un an, în 2009.","A antrenat apoi Bayern și Manchester City."]],
  ["José Mourinho","antrenori","Portugalia","Antrenor · n. 1963",["Liga Campionilor cu Porto în 2004 și cu Inter în 2010.","A câștigat campionate în patru țări."]],
  ["Carlo Ancelotti","antrenori","Italia","Antrenor · n. 1959",["Cinci Ligi ale Campionilor ca antrenor, cu Milan și Real Madrid.","A câștigat campionate în mai multe țări mari."]],
  ["Rinus Michels","antrenori","Olanda","Antrenor · 1928–2005",["Părintele „fotbalului total” la Ajax și la echipa Olandei.","Campion european cu Olanda în 1988."]],
  ["Didier Deschamps","antrenori","Franța","Antrenor · n. 1968",["Campion mondial ca jucător în 1998 și ca antrenor în 2018."]],
  ["Lionel Scaloni","antrenori","Argentina","Antrenor · n. 1978",["A dus Argentina la Copa América 2021 și la Cupa Mondială 2022."]],
  ["Mircea Lucescu","antrenori","România","Antrenor · n. 1945",["A câștigat Cupa UEFA în 2009 cu Șahtior Donețk.","A antrenat multe cluburi mari din Europa de Est."]],
  ["Emerich Jenei","antrenori","România","Antrenor",["Antrenorul Stelei la finala Cupei Campionilor din 1986."]],

  ["Eusébio","jucatori","Portugalia","Atacant · 1942–2014",["Balonul de Aur în 1965.","Golgheter la Cupa Mondială 1966, cu 9 goluri."]],
  ["Ferenc Puskás","jucatori","Ungaria","Atacant · 1927–2006",["Vedeta „Echipei de Aur” a Ungariei, finalistă în 1954.","Premiul FIFA pentru cel mai frumos gol îi poartă numele."]],
  ["Alfredo Di Stéfano","jucatori","Argentina și Spania","Atacant · 1926–2014",["Real Madrid a câștigat cu el primele cinci Cupe ale Campionilor.","Baloane de Aur în 1957 și 1959."]],
  ["Garrincha","jucatori","Brazilia","Extremă · 1933–1983",["Campion mondial în 1958 și 1962.","A fost vedeta turneului din 1962."]],
  ["Bobby Charlton","jucatori","Anglia","Mijlocaș · 1937–2023",["Campion mondial în 1966.","Balonul de Aur în 1966."]],
  ["Gerd Müller","jucatori","Germania","Atacant · 1945–2021",["14 goluri la Cupele Mondiale din 1970 și 1974.","Campion mondial în 1974."]],
  ["George Best","jucatori","Irlanda de Nord","Extremă · 1946–2005",["Balonul de Aur în 1968, la Manchester United."]],
  ["Just Fontaine","jucatori","Franța","Atacant · 1933–2023",["13 goluri la Cupa Mondială din 1958, record pentru o singură ediție."]],
  ["Marco van Basten","jucatori","Olanda","Atacant · n. 1964",["Trei Baloane de Aur: 1988, 1989, 1992.","Golul din finala Euro 1988."]],
  ["Ruud Gullit","jucatori","Olanda","Mijlocaș · n. 1962",["Balonul de Aur în 1987.","Campion european în 1988."]],
  ["Lothar Matthäus","jucatori","Germania","Mijlocaș · n. 1961",["Căpitanul Germaniei campioane mondiale în 1990.","Balonul de Aur în 1990."]],
  ["Miroslav Klose","jucatori","Germania","Atacant · n. 1978",["16 goluri la Cupele Mondiale, record.","Campion mondial în 2014."]],
  ["Roberto Baggio","jucatori","Italia","Atacant · n. 1967",["Balonul de Aur în 1993.","A ratat penalty-ul decisiv în finala din 1994."]],
  ["Paolo Rossi","jucatori","Italia","Atacant · 1956–2020",["Golgheter și campion mondial în 1982."]],
  ["Romário","jucatori","Brazilia","Atacant · n. 1966",["Campion mondial în 1994.","Cel mai bun jucător al turneului din 1994."]],
  ["Zico","jucatori","Brazilia","Mijlocaș · n. 1953",["Legenda lui Flamengo.","Vedeta Braziliei din 1982."]],
  ["Rivaldo","jucatori","Brazilia","Mijlocaș ofensiv · n. 1972",["Balonul de Aur în 1999.","Campion mondial în 2002."]],
  ["Cafu","jucatori","Brazilia","Fundaș · n. 1970",["A jucat în trei finale mondiale la rând: 1994, 1998, 2002.","Căpitan în 2002."]],
  ["Roberto Carlos","jucatori","Brazilia","Fundaș · n. 1973",["Lovitura liberă cu efect din 1997, împotriva Franței.","Campion mondial în 2002."]],
  ["Neymar","jucatori","Brazilia","Atacant · n. 1992",["Liga Campionilor cu Barcelona în 2015.","Aur olimpic cu Brazilia în 2016."]],
  ["Thierry Henry","jucatori","Franța","Atacant · n. 1977",["Campion mondial în 1998 și european în 2000.","Cel mai bun marcator din istoria Arsenalului."]],
  ["Karim Benzema","jucatori","Franța","Atacant · n. 1987",["Balonul de Aur în 2022.","A jucat mulți ani la Real Madrid."]],
  ["Andrea Pirlo","jucatori","Italia","Mijlocaș · n. 1979",["Campion mondial în 2006.","Cunoscut pentru paselele lungi și loviturile libere."]],
  ["Fabio Cannavaro","jucatori","Italia","Fundaș · n. 1973",["Căpitanul Italiei campioane mondiale în 2006.","Balonul de Aur în 2006."]],
  ["Xavi","jucatori","Spania","Mijlocaș · n. 1980",["Campion european în 2008 și 2012, mondial în 2010.","Motorul Barcelonei lui Guardiola."]],
  ["Sergio Ramos","jucatori","Spania","Fundaș · n. 1986",["Campion mondial în 2010.","Patru Ligi ale Campionilor cu Real Madrid."]],
  ["Raúl","jucatori","Spania","Atacant · n. 1977",["Simbolul Real Madridului.","Trei Ligi ale Campionilor."]],
  ["Zlatan Ibrahimović","jucatori","Suedia","Atacant · n. 1981",["A jucat la Ajax, Juventus, Inter, Barcelona, Milan și PSG."]],
  ["Robert Lewandowski","jucatori","Polonia","Atacant · n. 1988",["A marcat 5 goluri în 9 minute într-un meci Bayern–Wolfsburg, în 2015."]],
  ["Luis Suárez","jucatori","Uruguay","Atacant · n. 1987",["Gheata de Aur europeană în 2014 și 2016."]],
  ["Harry Kane","jucatori","Anglia","Atacant · n. 1993",["Golgheter la Cupa Mondială 2018, cu 6 goluri."]],
  ["Wayne Rooney","jucatori","Anglia","Atacant · n. 1985",["Peste 250 de goluri pentru Manchester United."]],
  ["David Beckham","jucatori","Anglia","Mijlocaș · n. 1975",["Liga Campionilor cu Manchester United în 1999.","Specialist în lovituri libere."]],
  ["Steven Gerrard","jucatori","Anglia","Mijlocaș · n. 1980",["Căpitanul lui Liverpool la finala de la Istanbul, din 2005."]],
  ["Kevin De Bruyne","jucatori","Belgia","Mijlocaș · n. 1991",["Liga Campionilor cu Manchester City în 2023."]],
  ["Mohamed Salah","jucatori","Egipt","Extremă · n. 1992",["Liga Campionilor cu Liverpool în 2019."]],
  ["Erling Haaland","jucatori","Norvegia","Atacant · n. 2000",["36 de goluri într-un sezon de Premier League, în 2022–23."]],
  ["Samuel Eto’o","jucatori","Camerun","Atacant · n. 1981",["Fotbalistul african al anului de patru ori.","Campion european cu Barcelona și cu Inter."]],
  ["Didier Drogba","jucatori","Coasta de Fildeș","Atacant · n. 1978",["A adus Chelsea victoria în Liga Campionilor 2012, cu un gol și penalty-ul decisiv."]],
  ["George Weah","jucatori","Liberia","Atacant · n. 1966",["Singurul african cu Balonul de Aur (1995).","Mai târziu, președinte al Liberiei."]],
  ["Roger Milla","jucatori","Camerun","Atacant · n. 1952",["Vedeta turneului din 1990, la 38 de ani."]],
  ["Hristo Stoichkov","jucatori","Bulgaria","Atacant · n. 1966",["Balonul de Aur în 1994.","A dus Bulgaria în semifinale la Cupa Mondială 1994."]],
  ["Ilie Dumitrescu","jucatori","România","Atacant · n. 1969",["A marcat de două ori în victoria 3–2 cu Argentina, în 1994."]],
  ["Cristian Chivu","jucatori","România","Fundaș · n. 1980",["A câștigat tripla cu Inter în 2010."]],

  ["Gordon Banks","portari","Anglia","Portar · 1937–2019",["Campion mondial în 1966.","Celebra intervenție împotriva lui Pelé, în 1970."]],
  ["Dino Zoff","portari","Italia","Portar · n. 1942",["A fost căpitan și campion mondial în 1982, la 40 de ani."]],
  ["Peter Schmeichel","portari","Danemarca","Portar · n. 1963",["Campion european în 1992 cu Danemarca.","Tripla cu Manchester United în 1999."]],
  ["Oliver Kahn","portari","Germania","Portar · n. 1969",["Primul portar cu Mingea de Aur la o Cupă Mondială (2002)."]],
  ["Thibaut Courtois","portari","Belgia","Portar · n. 1992",["Parade decisive în finala Ligii Campionilor din 2022, cu Real Madrid."]],
  ["Gianluigi Donnarumma","portari","Italia","Portar · n. 1999",["Cel mai bun jucător la Euro 2020, câștigat de Italia."]],

  ["Matt Busby","antrenori","Scoția","Antrenor · 1909–1994",["A dus Manchester United la prima Cupă a Campionilor câștigată de un club englez (1968)."]],
  ["Bill Shankly","antrenori","Scoția","Antrenor · 1913–1981",["A construit Liverpoolul modern, între 1959 și 1974."]],
  ["Brian Clough","antrenori","Anglia","Antrenor · 1935–2004",["Nottingham Forest, campioană europeană în 1979 și 1980."]],
  ["Alf Ramsey","antrenori","Anglia","Antrenor · 1920–1999",["Selecționerul Angliei campioane mondiale în 1966."]],
  ["Arrigo Sacchi","antrenori","Italia","Antrenor · n. 1946",["Milan, campioană europeană în 1989 și 1990, cu apărare în zonă."]],
  ["Marcello Lippi","antrenori","Italia","Antrenor · n. 1948",["Selecționerul Italiei campioane mondiale în 2006."]],
  ["Vicente del Bosque","antrenori","Spania","Antrenor · n. 1950",["Campion mondial în 2010 și european în 2012."]],
  ["Joachim Löw","antrenori","Germania","Antrenor · n. 1960",["Selecționerul Germaniei campioane mondiale în 2014."]],
  ["Jürgen Klopp","antrenori","Germania","Antrenor · n. 1967",["Cu Liverpool: Liga Campionilor în 2019 și Premier League în 2020."]],
  ["Luiz Felipe Scolari","antrenori","Brazilia","Antrenor · n. 1948",["Selecționerul Braziliei campioane mondiale în 2002."]],
  ["Valeriy Lobanovskyi","antrenori","Ucraina","Antrenor · 1939–2002",["Dinamo Kiev, câștigătoare a Cupei Cupelor în 1975 și 1986."]],
  ["Anghel Iordănescu","antrenori","România","Antrenor · n. 1950",["Selecționerul României la Cupa Mondială din 1994."]],
  ["Yuriy Vernydub","antrenori","Ucraina","Antrenor",["Antrenorul lui Sheriff Tiraspol la victoria cu Real Madrid, din 2021."]]
];

const QUIZ = [
  {q:"Unde a fost înființată Football Association în 1863?",o:["Paris","Londra","Glasgow"],a:1},
  {q:"Cine a câștigat prima Cupă Mondială, în 1930?",o:["Brazilia","Argentina","Uruguay"],a:2},
  {q:"În ce an a fost fondată FIFA?",o:["1904","1930","1863"],a:0},
  {q:"Ce echipă a învins Real Madrid pe Bernabéu în 2021?",o:["Steaua București","Sheriff Tiraspol","Dinamo Kiev"],a:1},
  {q:"Care țară are cele mai multe titluri mondiale?",o:["Germania","Italia","Brazilia"],a:2},
  {q:"În ce oraș a câștigat Steaua Cupa Campionilor în 1986?",o:["Sevilla","Paris","Londra"],a:0}
];

/* ---------- CRONOLOGIE ---------- */
function eventItem(e) {
  const li = document.createElement("li");
  li.className = "event"; li.dataset.cat = e.c;
  li.dataset.text = (e.y + " " + e.t + " " + e.d).toLowerCase();
  const yr = Object.assign(document.createElement("div"), {className: "yr", textContent: e.y});
  const box = document.createElement("div");
  box.append(Object.assign(document.createElement("h3"), {textContent: e.t}),
             Object.assign(document.createElement("p"), {textContent: e.d}));
  li.append(yr, box);
  return li;
}
const tl = $("#timeline"), chips = $("#chips"), search = $("#search");
let cat = "toate";
EVENTS.forEach(e => tl.appendChild(eventItem(e)));
function applyFilter() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  tl.querySelectorAll(".event").forEach(li => {
    const ok = (cat === "toate" || li.dataset.cat === cat) && li.dataset.text.includes(q);
    li.hidden = !ok; if (ok) shown++;
  });
  $("#empty").hidden = shown > 0;
}
CATS.forEach(([k, label], i) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = label; b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    cat = k;
    chips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    applyFilter();
  };
  chips.appendChild(b);
});
search.addEventListener("input", applyFilter);

/* ---------- TABEL CUPE MONDIALE ---------- */
let sortKey = "y", dir = 1;
function renderTable() {
  const q = $("#wcsearch").value.trim().toLowerCase();
  const rows = WC.filter(r => (r.host + " " + r.w + " " + r.r).toLowerCase().includes(q))
    .sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * dir);
  const body = $("#wc tbody"); body.textContent = "";
  rows.forEach(r => {
    const tr = body.insertRow();
    [r.y, r.host, r.w, r.r, r.s].forEach(v => { tr.insertCell().textContent = v; });
  });
}
document.querySelectorAll("#wc th[data-k]").forEach(th => {
  const go = () => { const k = th.dataset.k; dir = sortKey === k ? -dir : 1; sortKey = k; renderTable(); };
  th.addEventListener("click", go);
  th.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
});
$("#wcsearch").addEventListener("input", renderTable);
renderTable();

/* ---------- GRAFIC TITLURI ---------- */
const counts = {};
WC.forEach(r => counts[r.w] = (counts[r.w] || 0) + 1);
const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
const bars = $("#bars");
sorted.forEach(([name, n]) => {
  const row = document.createElement("div"); row.className = "bar2";
  const bar = document.createElement("i"); bar.dataset.w = (n / sorted[0][1] * 100) + "%";
  row.append(Object.assign(document.createElement("span"), {textContent: name}), bar,
             Object.assign(document.createElement("b"), {textContent: n}));
  bars.appendChild(row);
});
const growBars = () => bars.querySelectorAll("i").forEach(i => i.style.width = i.dataset.w);

/* ---------- PERSONALITĂȚI ---------- */
const slug = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
function personCard([n, c, country, role, facts]) {
  const card = document.createElement("article");
  card.className = "card"; card.dataset.cat = c;
  card.dataset.text = (n + " " + country + " " + role).toLowerCase();
  const ph = document.createElement("div");
  ph.className = "photo";
  ph.textContent = n.split(" ").map(w => w[0]).slice(0, 2).join("");
  const img = new Image();
  img.alt = ""; img.loading = "lazy"; img.src = "img/" + slug(n) + ".jpg";
  img.onerror = () => img.remove();
  ph.appendChild(img);
  const body = document.createElement("div");
  const ul = document.createElement("ul");
  facts.forEach(f => ul.appendChild(Object.assign(document.createElement("li"), {textContent: f})));
  body.append(Object.assign(document.createElement("h3"), {textContent: n}),
              Object.assign(document.createElement("p"), {className: "meta", textContent: country + " · " + role}), ul);
  card.append(ph, body);
  return card;
}
const grid = $("#people"), pchips = $("#pchips"), psearch = $("#psearch");
const PCATS = [["toti","Toți"],["jucatori","Jucători"],["portari","Portari"],["antrenori","Antrenori și manageri"]];
let pcat = "toti";
PEOPLE.forEach(p => grid.appendChild(personCard(p)));
function filterPeople() {
  const q = psearch.value.trim().toLowerCase();
  let n = 0;
  grid.querySelectorAll(".card").forEach(c => {
    c.hidden = !((pcat === "toti" || c.dataset.cat === pcat) && c.dataset.text.includes(q));
    if (!c.hidden) n++;
  });
  $("#pcount").textContent = n + " din " + PEOPLE.length + " personalități";
}
PCATS.forEach(([k, label], i) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = label; b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    pcat = k;
    pchips.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    filterPeople();
  };
  pchips.appendChild(b);
});
psearch.addEventListener("input", filterPeople);
filterPeople();

/* ---------- ROMÂNIA ȘI MOLDOVA ---------- */
EVENTS.filter(e => e.c === "local").forEach(e => $("#local").appendChild(eventItem(e)));
PEOPLE.filter(p => p[2] === "România" || p[0] === "Yuriy Vernydub").forEach(p => $("#localpeople").appendChild(personCard(p)));

/* ---------- QUIZ ---------- */
const box = $("#quizbox");
let qi = 0, score = 0;
function showQ() {
  const q = QUIZ[qi];
  box.textContent = "";
  const cnt = Object.assign(document.createElement("p"), {className: "count", textContent: "Întrebarea " + (qi + 1) + " din " + QUIZ.length});
  const h = Object.assign(document.createElement("h3"), {textContent: q.q});
  const opts = Object.assign(document.createElement("div"), {className: "opts"});
  const next = Object.assign(document.createElement("button"), {className: "next", type: "button", hidden: true, textContent: qi === QUIZ.length - 1 ? "Vezi scorul" : "Următoarea"});
  q.o.forEach((t, i) => {
    const b = Object.assign(document.createElement("button"), {type: "button", textContent: t});
    b.onclick = () => {
      const all = opts.querySelectorAll("button");
      all.forEach(x => x.disabled = true);
      all[q.a].classList.add("good");
      if (i === q.a) score++; else b.classList.add("bad");
      next.hidden = false; next.focus();
    };
    opts.appendChild(b);
  });
  next.onclick = () => { qi++; qi < QUIZ.length ? showQ() : showEnd(); };
  box.append(cnt, h, opts, next);
}
function showEnd() {
  box.textContent = "";
  const h = Object.assign(document.createElement("h3"), {textContent: "Scor: " + score + " din " + QUIZ.length});
  const p = Object.assign(document.createElement("p"), {textContent: score >= 5 ? "Excelent, ești gata de prezentare." : "Mai citește cronologia și încearcă din nou."});
  const b = Object.assign(document.createElement("button"), {className: "next", type: "button", textContent: "Reia quiz-ul"});
  b.onclick = () => { qi = 0; score = 0; showQ(); };
  box.append(h, p, b);
}
showQ();

/* ---------- CONTOARE ---------- */
document.querySelectorAll("[data-to]").forEach(el => {
  const to = +el.dataset.to, t0 = performance.now();
  (function step(t) {
    const k = Math.min((t - t0) / 1400, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  })(t0);
});

/* ---------- TEMĂ ---------- */
$("#theme").onclick = () => {
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  r.dataset.theme = dark ? "light" : "dark";
};

/* ---------- SLIDE-URI ---------- */
const deck = $("#deck"), slides = [...document.querySelectorAll(".slide")], dots = $("#dots");
let cur = 0;
slides.forEach((s, i) => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = (i + 1) + ". " + s.dataset.title;
  b.onclick = () => go(i);
  dots.appendChild(b);
});
function go(i) {
  cur = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, k) => { s.style.transform = "translateX(" + (-cur * 100) + "%)"; s.inert = k !== cur; });
  dots.querySelectorAll("button").forEach((b, k) => k === cur ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"));
  $("#pos").textContent = (cur + 1) + " / " + slides.length;
  $("#prev").disabled = cur === 0; $("#next").disabled = cur === slides.length - 1;
  if (slides[cur].contains(bars)) growBars();
  history.replaceState(null, "", "#" + (cur + 1));
}
$("#prev").onclick = () => go(cur - 1);
$("#next").onclick = () => go(cur + 1);
document.addEventListener("keydown", e => {
  if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") go(cur + 1);
  else if (e.key === "ArrowLeft" || e.key === "PageUp") go(cur - 1);
  else if (e.key === "Home") go(0);
  else if (e.key === "End") go(slides.length - 1);
});
let tx = null;
deck.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, {passive: true});
deck.addEventListener("touchend", e => {
  if (tx === null) return;
  const d = e.changedTouches[0].clientX - tx; tx = null;
  if (Math.abs(d) > 70) go(cur + (d < 0 ? 1 : -1));
});
go((parseInt(location.hash.slice(1), 10) || 1) - 1);

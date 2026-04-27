var produkter = [
  { namn: "Svenska Flaggan",      pris: 89,  kategori: "nation",   bild: "./img/NoteGPT_Image_20260426204734.png" },
  { namn: "HundEnheten",             pris: 119, kategori: "polis",    bild: "./img/NoteGPT_Image_20260426204944.png" },
  { namn: "Jägarförbanden",           pris: 149, kategori: "militär",  bild: "./img/NoteGPT_Image_20260426205235.png" },
  { namn: "NOA Patch",    pris: 135, kategori: "special",  bild: "./img/NoteGPT_Image_20260426210914.png" },
  { namn: "Insatsstyrkan Patch",           pris: 109, kategori: "polis",    bild: "./img/NoteGPT_Image_20260426205628.png" },
  { namn: "Trafikenheten",        pris: 99,  kategori: "polis",     bild: "./img/NoteGPT_Image_20260426210608.png" },
  { namn: "Särskilda Polis Taktiken",   pris: 159, kategori: "polis",  bild: "./img/NoteGPT_Image_20260426210241.png" },
  { namn: "Medicinsk Kors",       pris: 89,  kategori: "taktisk",  bild: "./img/NoteGPT_Image_20260426212624.png" },
  { namn: "Custom Namn Patch",    pris: 199, kategori: "anpassad", bild: "./img/NoteGPT_Image_20260426212754.png" },
  { namn: "Norska Flaggan",       pris: 89,  kategori: "nation",   bild: "./img/NoteGPT_Image_20260426212849.png" },
  { namn: "För kung och fosterland",        pris: 109, kategori: "speciel",     bild: "./img/NoteGPT_Image_20260426213859.png" },
  { namn: "Bombskyddet",    pris: 179, kategori: "polis",  bild: "./img/NoteGPT_Image_20260426213228.png" },
];



//  VARUKORG – sparas som en lista med produkter

var varukorg = [];



//  VILKEN KATEGORI ÄR VALD JUST NU?
//  Börjar på "alla" = visa allt

var valdKategori = "alla";



//  VISA PRODUKTER – kallas varje gång något ändras
//  (sökning, sortering, kategori)

function visaProdukter() {

  // Hämta vad användaren skrivit i sökfältet
  var sokText = document.getElementById("sok").value.toLowerCase();

  // Hämta vald sortering
  var sortering = document.getElementById("sortera").value;

  // Filtrera produkterna – ta bara de som matchar sökning och kategori
  var filtrerade = [];

  for (var i = 0; i < produkter.length; i++) {
    var p = produkter[i];

    var matcharKategori = (valdKategori === "alla") || (p.kategori === valdKategori);
    var matcharSok = p.namn.toLowerCase().includes(sokText);

    if (matcharKategori && matcharSok) {
      filtrerade.push(p);
    }
  }

  // Sortera listan om användaren valt något
  if (sortering === "billigast") {
    filtrerade.sort(function(a, b) { return a.pris - b.pris; });
  } else if (sortering === "dyrast") {
    filtrerade.sort(function(a, b) { return b.pris - a.pris; });
  } else if (sortering === "namn") {
    filtrerade.sort(function(a, b) { return a.namn.localeCompare(b.namn, "sv"); });
  }

  // Bygg upp HTML för alla produktkort
  var grid = document.getElementById("grid");
  grid.innerHTML = "";   // Töm rutnätet först

  if (filtrerade.length === 0) {
    grid.innerHTML = "<p style='color: gray; font-size: 12px;'>Inga produkter hittades.</p>";
    return;
  }

  for (var j = 0; j < filtrerade.length; j++) {
    var prod = filtrerade[j];

    // Skapa ett kort för produkten
    var kort = document.createElement("div");
    kort.className = "kort";

    // Bygg HTML inuti kortet
    kort.innerHTML =
      "<img src='" + prod.bild + "' alt='" + prod.namn + "' onerror=\"this.style.background='#333'; this.src='';\">" +
      "<div class='kort-info'>" +
        "<p>" + prod.namn + "</p>" +
        "<p class='kort-pris'>" + prod.pris + " kr</p>" +
        "<button onclick=\"laggTill('" + prod.namn + "')\">+ Lägg till</button>" +
      "</div>";

    grid.appendChild(kort);
  }
}



//  BYTA KATEGORI – kallas när man klickar en kategoriknapp

function byttKategori(kategori, knapp) {

  // Spara vald kategori
  valdKategori = kategori;

  // Ta bort "vald"-klassen från alla knappar
  var alleKnappar = document.querySelectorAll("#kategorier button");
  for (var i = 0; i < alleKnappar.length; i++) {
    alleKnappar[i].classList.remove("vald");
  }

  // Lägg till "vald"-klassen på den knapp som klickades
  knapp.classList.add("vald");

  // Uppdatera produkterna
  visaProdukter();
}



//  LÄGGA TILL I VARUKORGEN

function laggTill(produktNamn) {

  // Hitta produkten i listan
  var hittad = null;
  for (var i = 0; i < produkter.length; i++) {
    if (produkter[i].namn === produktNamn) {
      hittad = produkter[i];
    }
  }

  if (hittad === null) return;

  // Kolla om produkten redan finns i varukorgen
  var finnsDan = false;
  for (var j = 0; j < varukorg.length; j++) {
    if (varukorg[j].namn === produktNamn) {
      varukorg[j].antal++;
      finnsDan = true;
    }
  }

  // Om den inte fanns – lägg till den
  if (!finnsDan) {
    varukorg.push({ namn: hittad.namn, pris: hittad.pris, bild: hittad.bild, antal: 1 });
  }

  // Uppdatera siffran på varukorgsknappen
  uppdateraAntal();

  // Visa popup
  visaPopup();
}



//  UPPDATERA SIFFRAN PÅ VARUKORGSKNAPPEN

function uppdateraAntal() {
  var totalt = 0;
  for (var i = 0; i < varukorg.length; i++) {
    totalt += varukorg[i].antal;
  }
  document.getElementById("antal").innerText = totalt;
}



//  ÖPPNA VARUKORGEN

function oppnaVarukorg() {
  document.getElementById("varukorg").style.display = "block";
  uppdateraVarukorgPanel();
}



//  STÄNGA VARUKORGEN

function stangVarukorg() {
  document.getElementById("varukorg").style.display = "none";
}



//  VISA INNEHÅLLET I VARUKORGEN

function uppdateraVarukorgPanel() {
  var lista = document.getElementById("varukorg-lista");
  lista.innerHTML = "";

  if (varukorg.length === 0) {
    lista.innerHTML = "<p style='color: gray; font-size: 12px;'>Din varukorg är tom.</p>";
    document.getElementById("totalpris").innerText = "";
    document.getElementById("kassa-knapp").style.display = "none";
    return;
  }

  document.getElementById("kassa-knapp").style.display = "block";

  var total = 0;

  for (var i = 0; i < varukorg.length; i++) {
    var item = varukorg[i];
    total += item.pris * item.antal;

    var rad = document.createElement("div");
    rad.className = "varukorg-rad";

    rad.innerHTML =
      "<img src='" + item.bild + "' alt='" + item.namn + "' onerror=\"this.style.background='#333'; this.src='';\">" +
      "<p>" + item.namn + "<br><small>Antal: " + item.antal + "</small></p>" +
      "<span>" + (item.pris * item.antal) + " kr</span>" +
      "<button class='ta-bort' onclick=\"taBort('" + item.namn + "')\">✕</button>";

    lista.appendChild(rad);
  }

  document.getElementById("totalpris").innerText = "Totalt: " + total + " kr";
}



//  TA BORT FRÅN VARUKORGEN

function taBort(produktNamn) {
  var nyVarukorg = [];
  for (var i = 0; i < varukorg.length; i++) {
    if (varukorg[i].namn !== produktNamn) {
      nyVarukorg.push(varukorg[i]);
    }
  }
  varukorg = nyVarukorg;

  uppdateraAntal();
  uppdateraVarukorgPanel();
}



//  VISA POPUP "Lagd i varukorgen"

function visaPopup() {
  var popup = document.getElementById("popup");
  popup.style.display = "block";

  // Göm popupen efter 2 sekunder
  setTimeout(function() {
    popup.style.display = "none";
  }, 2000);
}



//  STARTA SIDAN – visa alla produkter direkt
visaProdukter();

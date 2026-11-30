const countryTitles = {
  "Suomi": "Finland",
  "Ruotsi": "Sweden",
  "Norja": "Norway",
  "Tanska": "Denmark",
  "Viro": "Estonia",
  "Latvia": "Latvia",
  "Liettua": "Lithuania",
  "Puola": "Poland",
  "Saksa": "Germany",
  "Britannia": "United Kingdom",
  "Hollanti": "Netherlands",
  "Belgia": "Belgium",
  "Ranska": "France",
  "Espanja": "Spain",
  "Tšekki": "Czech Republic",
  "Slovakia": "Slovakia",
  "Itävalta": "Austria",
  "Unkari": "Hungary",
  "Italia": "Italy",
  "Vatikaani": "Vatican City",
  "Andorra": "Andorra",
  "Kreikka": "Greece",
  "Kypros": "Cyprus",
  "Venäjä": "Russia",
  "Turkki": "Turkey",
  "Qatar": "Qatar",
  "Kiina": "China",
  "Hong Kong": "Hong Kong",
  "Japani": "Japan",
  "Vietnam": "Vietnam",
  "Thaimaa": "Thailand",
  "Malesia": "Malaysia",
  "Singapore": "Singapore",
  "Egypti": "Egypt",
  "Kenia": "Kenya",
  "Mosambik": "Mozambique",
  "Zimbabwe": "Zimbabwe",
  "Botswana": "Botswana",
  "Etelä-Afrikka": "South Africa",
  "Kanada": "Canada",
  "Yhdysvallat": "United States",
  "Meksiko": "Mexico",
  "Hollannin Antillit": "Netherlands Antilles",
  "Venezuela": "Venezuela",
  "Brasilia": "Brazil",
  "Taiwan": "Taiwan",
  "Pohjois-Korea": "North Korea",
  "Etelä-Korea": "South Korea",
  "Filippiinit": "Philippines",
  "Indonesia": "Indonesia",
  "Laos": "Laos",
  "Kamputsea": "Cambodia",
  "Intia": "India",
  "Mongolia": "Mongolia",
  "Malediivit": "Maldives",
  "Australia": "Australia",
  "Uusi-Seelanti": "New Zealand",
  "Tahiti": "Tahiti",
  "Marokko": "Morocco",
  "Namibia": "Namibia",
  "Tansania": "Tanzania",
  "Sambia": "Zambia",
  "Malawi": "Malawi",
  "Lesotho": "Lesotho",
  "Eswatini": "Eswatini",
  "Kuuba": "Cuba",
  "Bahama": "The Bahamas",
  "Jamaika": "Jamaica",
  "Panama": "Panama",
  "Kolumbia": "Colombia",
  "Chile": "Chile",
  "Peru": "Peru",
  "Argentiina": "Argentina",
  "Portugali": "Portugal",
  "Liechtenstein": "Liechtenstein",
  "Luxemburg": "Luxembourg",
  "San Marino": "San Marino",
  "Kosovo": "Kosovo",
  "Kroatia": "Croatia",
  "Slovenia": "Slovenia",
  "Montenegro": "Montenegro",
  "Serbia": "Serbia",
  "Bosnia ja Hertsegovina": "Bosnia and Herzegovina",
  "Pohjois-Makedonia": "North Macedonia",
  "Albania": "Albania",
  "Romania": "Romania",
  "Bulgaria": "Bulgaria",
  "Moldova": "Moldova",
  "Islanti": "Iceland",
  "Valko-Venäjä": "Belarus"
};

const preferredLanguage = (navigator.languages?.[0] || navigator.language || "fi")
  .split("-")[0]
  .toLowerCase();

const wikipediaLanguage = /^[a-z]{2,3}$/.test(preferredLanguage)
  ? preferredLanguage
  : "en";

document.querySelectorAll(".maaluokka, .country-card h3").forEach((element) => {
  const finnishName = element.textContent.trim();
  const englishName = countryTitles[finnishName];

  if (!englishName) {
    return;
  }

  let articleName;
  if (wikipediaLanguage === "fi") {
    articleName = finnishName;
  } else if (wikipediaLanguage === "en") {
    articleName = englishName;
  } else {
    articleName = null;
  }

  const url = articleName
    ? `https://${wikipediaLanguage}.wikipedia.org/wiki/${encodeURIComponent(articleName)}`
    : `https://${wikipediaLanguage}.wikipedia.org/w/index.php?search=${encodeURIComponent(englishName)}&title=Special:Search&fulltext=1`;

  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = finnishName;
  link.setAttribute("aria-label", `${finnishName}: Wikipedia`);

  element.textContent = "";
  element.appendChild(link);
});

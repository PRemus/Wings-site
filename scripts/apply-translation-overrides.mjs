import fs from "node:fs";
const languages = ["ro", "it", "de", "fr", "es"];
const overrides = JSON.parse(
  fs.readFileSync("messages/overrides.json", "utf8"),
);
const headings = JSON.parse(
  fs.readFileSync("messages/legal-headings.json", "utf8"),
);
for (const [index, language] of languages.entries()) {
  for (const section of ["ui", "privacy", "terms", "cookies"]) {
    const file = `messages/${language}/${section}.json`;
    if (!fs.existsSync(file)) continue;
    const dictionary = JSON.parse(fs.readFileSync(file, "utf8"));
    for (const key of Object.keys(dictionary)) {
      if (overrides[key]?.[language])
        dictionary[key] = overrides[key][language];
      if (/^(B-dul |Bucuresti,)/.test(key)) dictionary[key] = key;
      if (/^(wings-|sb-)/.test(key)) {
        const and = { ro: "și", it: "e", de: "und", fr: "et", es: "y" }[
          language
        ];
        dictionary[key] = key.replace(" and ", ` ${and} `);
      }
      if (headings[key])
        dictionary[key] = headings[key][index].toLocaleUpperCase(language);
      const heading = Object.keys(headings).find(
        (h) =>
          h.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase()) === key,
      );
      if (heading) dictionary[key] = headings[heading][index];
    }
    fs.writeFileSync(file, JSON.stringify(dictionary, null, 2) + "\n");
  }
}

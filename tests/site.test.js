const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");

const root = path.resolve(__dirname, "..");
const read = (file) => readFileSync(path.join(root, file), "utf8");
const languageScript = read("js/language.js");
const indexHtml = read("index.html");
const workflow = read(".github/workflows/build-cv.yml");
const pdfNames = {
  en: "Sergi_Santana_Ruiz_CV.pdf",
  es: "Sergi_Santana_Ruiz_CV_ES.pdf",
  ca: "Sergi_Santana_Ruiz_CV_CA.pdf",
};
const cvSources = {
  en: "cv/SergiSantanaCV_EN.tex",
  es: "cv/SergiSantanaCV_ES.tex",
  ca: "cv/SergiSantanaCV_CA.tex",
};
const translations = {
  es: "assets/translations/es.html",
  ca: "assets/translations/ca.html",
};
const expectedSections = {
  en: [
    "Summary",
    "Experience",
    "Speaking & Industry Engagement",
    "Technical Skills",
    "Education",
  ],
  es: [
    "Resumen",
    "Experiencia",
    "Divulgación y participación en el sector",
    "Competencias técnicas",
    "Formación",
  ],
  ca: [
    "Resum",
    "Experiència",
    "Divulgació i participació en el sector",
    "Competències tècniques",
    "Formació",
  ],
};
const voidElements = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

function parseLanguageConfig(source) {
  const languages = {};
  const entries = source.matchAll(/^[ \t]*(en|es|ca):[ \t]*\{([\s\S]*?)^[ \t]*\}/gm);

  for (const [, code, body] of entries) {
    const htmlLang = body.match(/htmlLang:\s*"([^"]+)"/);
    const pdf = body.match(/pdf:\s*"([^"]+)"/);
    const content = body.match(/content:\s*(?:"([^"]+)"|(null))/);
    languages[code] = {
      htmlLang: htmlLang && htmlLang[1],
      pdf: pdf && pdf[1],
      content: content && (content[1] || null),
    };
  }

  return languages;
}

function parseFragment(source) {
  const stack = [];
  const errors = [];
  const classes = new Set();
  const tokens = source.matchAll(/<!--[\s\S]*?-->|<\/?[a-z][^>]*>/gi);

  for (const [token] of tokens) {
    if (token.startsWith("<!--")) {
      continue;
    }

    const closing = /^<\//.test(token);
    const tag = token.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();
    const classAttribute = token.match(/\bclass\s*=\s*(["'])(.*?)\1/i);
    if (classAttribute) {
      classAttribute[2].split(/\s+/).forEach((value) => classes.add(value));
    }

    if (closing) {
      if (stack.pop() !== tag) {
        errors.push(`Unexpected closing tag </${tag}>`);
      }
    } else if (!voidElements.has(tag) && !/\/>$/.test(token)) {
      stack.push(tag);
    }
  }

  const headings = [...source.matchAll(/<(h[23])\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map(([, tag, contents]) => [
      tag.toLowerCase(),
      contents.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim(),
    ]);

  return { errors, stack, classes, headings };
}

function extractCssBlock(source, selector) {
  const start = source.indexOf(selector);
  assert.notEqual(start, -1, `Missing CSS selector: ${selector}`);
  const opening = source.indexOf("{", start);
  let depth = 0;

  for (let index = opening; index < source.length; index += 1) {
    if (source[index] === "{") {
      depth += 1;
    } else if (source[index] === "}") {
      depth -= 1;
      if (depth === 0) {
        return source.slice(opening + 1, index);
      }
    }
  }

  throw new Error(`Unclosed CSS block for ${selector}`);
}

test("language configuration matches source files, mobile translations, and PDF outputs", () => {
  const languages = parseLanguageConfig(languageScript);
  assert.deepEqual(Object.keys(languages).sort(), ["ca", "en", "es"]);
  assert.deepEqual(
    [...indexHtml.matchAll(/data-language="([a-z]+)"/g)].map(([, code]) => code).sort(),
    ["ca", "en", "es"],
  );

  for (const code of ["en", "es", "ca"]) {
    assert.equal(languages[code].htmlLang, code);
    assert.equal(languages[code].pdf, pdfNames[code]);
    assert.ok(read(cvSources[code]).length > 0, `Missing ${cvSources[code]}`);
    assert.ok(workflow.includes(cvSources[code]), `Workflow does not compile ${cvSources[code]}`);
    assert.match(
      workflow,
      new RegExp(
        `cp\\s+cv/SergiSantanaCV_${code.toUpperCase()}\\.pdf\\s+_site/${pdfNames[code]}`,
      ),
    );

    if (code === "en") {
      assert.equal(languages[code].content, null);
    } else {
      assert.equal(languages[code].content, translations[code]);
      assert.ok(read(translations[code]).length > 0, `Missing ${translations[code]}`);
    }
  }
});

test("each mobile CV has valid markup, required profile classes, and all sections", () => {
  const englishArticle = indexHtml
    .split('<article class="mobile-cv">')[1]
    .split("</article>")[0];
  const documents = {
    en: englishArticle,
    es: read(translations.es),
    ca: read(translations.ca),
  };

  for (const [code, document] of Object.entries(documents)) {
    const parsed = parseFragment(document);
    assert.deepEqual(parsed.errors, [], `${code} contains mismatched HTML tags`);
    assert.deepEqual(parsed.stack, [], `${code} contains unclosed HTML tags`);
    assert.deepEqual(parsed.headings[0], ["h2", "Sergi Santana Ruiz"]);
    assert.deepEqual(
      parsed.headings.filter(([tag]) => tag === "h2").slice(1).map(([, text]) => text),
      expectedSections[code],
    );
    for (const className of ["profile-name", "profile-title", "profile-contact", "role"]) {
      assert.ok(parsed.classes.has(className), `${code} is missing .${className}`);
    }

    const texSubheadingCount = read(cvSources[code]).match(
      /^\s*\\resumeSubheading\s*$/gm,
    ).length;
    const htmlSubheadingCount = parsed.headings.filter(([tag]) => tag === "h3").length;
    assert.equal(htmlSubheadingCount, texSubheadingCount, `${code} headings differ from its PDF source`);
  }
});

test("mobile breakpoint displays HTML CV and hides the PDF iframe", () => {
  const css = read("assets/css/style.css");
  assert.match(extractCssBlock(css, ".mobile-cv"), /display:\s*none/);

  const mobileStyles = extractCssBlock(css, "@media (max-width: 640px)");
  assert.match(extractCssBlock(mobileStyles, "iframe"), /display:\s*none/);
  assert.match(extractCssBlock(mobileStyles, ".mobile-cv"), /display:\s*block/);
  assert.match(mobileStyles, /overflow-wrap:\s*anywhere/);
});

test("Pages workflow includes the site shell and runtime assets", () => {
  assert.ok(workflow.includes("cp index.html _site/index.html"));
  assert.ok(workflow.includes("cp -r assets js _site/"));
});

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const languageScript = readFileSync(
  path.join(__dirname, "../js/language.js"),
  "utf8",
);

function createPage(fetchImplementation) {
  const attributes = () => ({
    values: {},
    setAttribute(name, value) {
      this.values[name] = value;
    },
  });
  const buttons = ["en", "es", "ca"].map((language) => ({
    dataset: { language },
    ...attributes(),
    addEventListener() {},
  }));
  const mobileCv = { innerHTML: "<p>English default</p>" };
  const openPdf = { href: "", textContent: "" };
  const downloadPdf = { href: "", textContent: "" };
  const pdfViewer = { title: "", src: "" };
  const siteTitle = { textContent: "" };
  const languageSwitcher = attributes();
  const languageStatus = { textContent: "" };
  const errors = [];
  const elements = {
    ".mobile-cv": mobileCv,
    "#open-pdf": openPdf,
    "#download-pdf": downloadPdf,
    "#cv-pdf": pdfViewer,
    "#site-title": siteTitle,
    ".language-switcher": languageSwitcher,
    "#language-status": languageStatus,
  };
  const document = {
    documentElement: { lang: "" },
    title: "",
    querySelector: (selector) => elements[selector],
    getElementById: (id) => elements[`#${id}`],
    querySelectorAll: () => buttons,
  };
  const context = vm.createContext({
    document,
    fetch: fetchImplementation,
    console: { error: (error) => errors.push(error) },
  });
  vm.runInContext(languageScript, context);

  return {
    setLanguage: context.setLanguage,
    document,
    mobileCv,
    openPdf,
    downloadPdf,
    pdfViewer,
    siteTitle,
    languageSwitcher,
    languageStatus,
    buttons,
    errors,
  };
}

test("selecting a language updates its mobile content, metadata, and PDF links", async (t) => {
  const cases = [
    {
      code: "en",
      lang: "en",
      header: "Sergi Santana Ruiz — Curriculum Vitae",
      pdf: "Sergi_Santana_Ruiz_CV.pdf",
      content: "<p>English default</p>",
      fetches: 0,
    },
    {
      code: "es",
      lang: "es",
      header: "Sergi Santana Ruiz — Currículum Vitae",
      pdf: "Sergi_Santana_Ruiz_CV_ES.pdf",
      content: "<p>Spanish translation</p>",
      fetches: 1,
    },
    {
      code: "ca",
      lang: "ca",
      header: "Sergi Santana Ruiz — Currículum Vitae",
      pdf: "Sergi_Santana_Ruiz_CV_CA.pdf",
      content: "<p>Catalan translation</p>",
      fetches: 1,
    },
  ];

  for (const language of cases) {
    await t.test(language.code, async () => {
      const fetches = [];
      const page = createPage(async (url) => {
        fetches.push(url);
        return { ok: true, text: async () => language.content };
      });

      await page.setLanguage(language.code);

      assert.equal(page.document.documentElement.lang, language.lang);
      assert.equal(page.mobileCv.innerHTML, language.content);
      assert.equal(page.openPdf.href, language.pdf);
      assert.equal(page.downloadPdf.href, language.pdf);
      assert.equal(page.pdfViewer.src, `${language.pdf}#view=FitH`);
      assert.equal(page.siteTitle.textContent, language.header);
      assert.equal(fetches.length, language.fetches);
      assert.deepEqual(
        page.buttons.map((button) => button.values["aria-pressed"]),
        ["en", "es", "ca"].map((code) => String(code === language.code)),
      );
    });
  }
});

test("failed translation loads report an error without replacing the current CV", async () => {
  const page = createPage(async () => ({
    ok: false,
    status: 404,
    text: async () => "",
  }));

  await page.setLanguage("es");

  assert.equal(page.mobileCv.innerHTML, "<p>English default</p>");
  assert.equal(page.document.documentElement.lang, "");
  assert.equal(
    page.languageStatus.textContent,
    "No se pudo cargar el idioma seleccionado. Inténtalo de nuevo.",
  );
  assert.equal(page.errors.length, 1);
});

test("a slower earlier language request cannot overwrite the latest selection", async () => {
  let resolveSpanish;
  const page = createPage((url) => {
    if (url.endsWith("/es.html")) {
      return new Promise((resolve) => {
        resolveSpanish = () =>
          resolve({ ok: true, text: async () => "<p>Spanish</p>" });
      });
    }
    return Promise.resolve({
      ok: true,
      text: async () => "<p>Catalan</p>",
    });
  });

  const spanishRequest = page.setLanguage("es");
  await page.setLanguage("ca");
  resolveSpanish();
  await spanishRequest;

  assert.equal(page.mobileCv.innerHTML, "<p>Catalan</p>");
  assert.equal(page.document.documentElement.lang, "ca");
  assert.equal(page.openPdf.href, "Sergi_Santana_Ruiz_CV_CA.pdf");
});

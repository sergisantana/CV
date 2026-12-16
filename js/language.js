const languages = {
  en: {
    htmlLang: "en",
    title: "Sergi Santana Ruiz — Senior System Software Engineer",
    header: "Sergi Santana Ruiz — Curriculum Vitae",
    languageLabel: "Select language",
    open: "Open PDF",
    download: "Download",
    pdf: "Sergi_Santana_Ruiz_CV.pdf",
    content: null,
    loadError: "Unable to load the selected language. Please try again."
  },
  es: {
    htmlLang: "es",
    title: "Sergi Santana Ruiz — Ingeniero sénior de software de sistemas",
    header: "Sergi Santana Ruiz — Currículum Vitae",
    languageLabel: "Seleccionar idioma",
    open: "Abrir PDF",
    download: "Descargar",
    pdf: "Sergi_Santana_Ruiz_CV_ES.pdf",
    content: "assets/translations/es.html",
    loadError: "No se pudo cargar el idioma seleccionado. Inténtalo de nuevo."
  },
  ca: {
    htmlLang: "ca",
    title: "Sergi Santana Ruiz — Enginyer sènior de programari de sistemes",
    header: "Sergi Santana Ruiz — Currículum Vitae",
    languageLabel: "Selecciona l'idioma",
    open: "Obrir PDF",
    download: "Descarregar",
    pdf: "Sergi_Santana_Ruiz_CV_CA.pdf",
    content: "assets/translations/ca.html",
    loadError: "No s'ha pogut carregar l'idioma seleccionat. Torna-ho a provar."
  }
};

const mobileCv = document.querySelector(".mobile-cv");
const languageButtons = document.querySelectorAll(".language-button");
const openPdf = document.getElementById("open-pdf");
const downloadPdf = document.getElementById("download-pdf");
const pdfViewer = document.getElementById("cv-pdf");
const siteTitle = document.getElementById("site-title");
const languageSwitcher = document.querySelector(".language-switcher");
const languageStatus = document.getElementById("language-status");
const defaultContent = mobileCv.innerHTML;
let currentRequest = 0;

async function setLanguage(code) {
  const language = languages[code];
  if (!language) {
    return;
  }

  const request = ++currentRequest;
  languageStatus.textContent = "";

  try {
    let content = defaultContent;
    if (language.content) {
      const response = await fetch(language.content);
      if (!response.ok) {
        throw new Error(`Could not load ${language.content}: ${response.status}`);
      }
      content = await response.text();
    }

    if (request !== currentRequest) {
      return;
    }

    mobileCv.innerHTML = content;
    document.documentElement.lang = language.htmlLang;
    document.title = language.title;
    siteTitle.textContent = language.header;
    languageSwitcher.setAttribute("aria-label", language.languageLabel);
    openPdf.href = language.pdf;
    openPdf.textContent = language.open;
    downloadPdf.href = language.pdf;
    downloadPdf.textContent = language.download;
    pdfViewer.title = language.header;
    pdfViewer.src = `${language.pdf}#view=FitH`;

    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === code));
    });
  } catch (error) {
    if (request === currentRequest) {
      console.error(error);
      languageStatus.textContent = language.loadError;
    }
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.language));
});

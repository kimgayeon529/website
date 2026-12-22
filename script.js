const languageButtons = document.querySelectorAll(".language-button");
const localizedElements = document.querySelectorAll("[data-ko][data-en]");
const pdfButton = document.querySelector("#save-pdf");

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    document.documentElement.lang = language;

    languageButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    localizedElements.forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.title = language === "ko" ? "김가연 — 포트폴리오" : "Kimgayeon — Portfolio";
  });
});

pdfButton.addEventListener("click", () => window.print());

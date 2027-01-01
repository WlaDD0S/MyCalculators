(function (window) {
  const storageKey = "mycalculators-language";

  function isLanguage(language) {
    return language === "ru" || language === "en";
  }

  function getInitialLanguage() {
    try {
      const savedLanguage = window.localStorage.getItem(storageKey);
      if (isLanguage(savedLanguage)) return savedLanguage;
    } catch (error) {
      console.error("Could not read the saved language preference:", error);
    }

    return (window.navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  function initialize(applyLanguage) {
    const buttons = Array.from(document.querySelectorAll("[data-language-choice]"));
    if (buttons.length === 0) {
      throw new Error("The language switch has no language buttons.");
    }

    function selectLanguage(language, savePreference) {
      if (!isLanguage(language)) {
        throw new Error(`Unsupported language: ${language}`);
      }

      if (savePreference) {
        try {
          window.localStorage.setItem(storageKey, language);
        } catch (error) {
          console.error("Could not save the language preference:", error);
        }
      }

      buttons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.languageChoice === language));
      });
      document.querySelectorAll(".language-switch").forEach(switcher => {
        switcher.setAttribute("aria-label", language === "ru" ? "Язык" : "Language");
      });
      applyLanguage(language);
    }

    buttons.forEach(button => {
      button.addEventListener("click", () => {
        selectLanguage(button.dataset.languageChoice, true);
      });
    });

    selectLanguage(getInitialLanguage(), false);
  }

  window.MyCalculatorsLanguage = Object.freeze({ initialize });
})(window);

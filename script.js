// حفظ واسترجاع إعدادات الموقع
const savedTheme = localStorage.getItem("theme") || "dark";
const savedLanguage = localStorage.getItem("language") || "ar";

// تطبيق الوضع
function applyTheme(theme) {
    document.body.classList.toggle("light-mode", theme === "light");
    localStorage.setItem("theme", theme);
}

// تطبيق اللغة
function applyLanguage(language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    localStorage.setItem("language", language);

    // تغيير النصوص التي عليها data-ar و data-en
    document.querySelectorAll("[data-ar][data-en]").forEach(element => {
        element.textContent =
            language === "ar"
                ? element.getAttribute("data-ar")
                : element.getAttribute("data-en");
    });

    // تحديث زر تغيير اللغة
    const languageButton = document.getElementById("languageToggle");

    if (languageButton) {
        languageButton.textContent =
            language === "ar" ? "English" : "العربية";
    }
}

// تشغيل الإعدادات عند فتح أي صفحة
document.addEventListener("DOMContentLoaded", () => {

    applyTheme(savedTheme);
    applyLanguage(savedLanguage);

    // زر تغيير الوضع
    const themeButton = document.getElementById("themeToggle");

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            const newTheme =
                document.body.classList.contains("light-mode")
                    ? "dark"
                    : "light";

            applyTheme(newTheme);
        });
    }

    // زر تغيير اللغة
    const languageButton = document.getElementById("languageToggle");

    if (languageButton) {
        languageButton.addEventListener("click", () => {
            const newLanguage =
                document.documentElement.lang === "ar" ? "en" : "ar";

            applyLanguage(newLanguage);
        });
    }
});
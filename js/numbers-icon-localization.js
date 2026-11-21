// Select the Mixed Advanced artwork that matches the active interface language.
(function () {
    'use strict';

    const ICONS_BY_LOCALE = Object.freeze({
        'en-US': 'images/numbers/mixed-advanced-title.png',
        'es-ES': 'images/numbers/mixed-advanced-es-ES.png',
        'it-IT': 'images/numbers/mixed-advanced-it-IT.png',
        'fr-FR': 'images/numbers/mixed-advanced-fr-FR.png'
    });
    const icon = document.querySelector('[data-number-icon=\"mixed-advanced\"]');

    if (!icon) return;

    function updateIcon(locale) {
        const activeLocale = locale || window.EnglishNextLevelLocalization?.getActiveLocale?.() || 'en-US';
        icon.src = ICONS_BY_LOCALE[activeLocale] || ICONS_BY_LOCALE['en-US'];
    }

    updateIcon();
    window.addEventListener('enl:locale-change', (event) => {
        updateIcon(event.detail?.locale);
    });
})();

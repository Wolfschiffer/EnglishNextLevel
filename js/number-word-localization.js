// Spell number values in the selected course language for display and speech.
(function (root) {
    const spanishSmall = [
        'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
        'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete',
        'dieciocho', 'diecinueve'
    ];
    const spanishTens = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
    const spanishHundreds = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
    const italianSmall = [
        'zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove',
        'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici',
        'diciassette', 'diciotto', 'diciannove'
    ];
    const italianTens = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];
    const frenchSmall = [
        'zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf',
        'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize'
    ];
    const frenchTens = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];

    function spanishUnderHundred(value) {
        if (value < 20) return spanishSmall[value];
        if (value < 30) {
            if (value === 20) return 'veinte';
            return ({
                22: 'veintidós',
                23: 'veintitrés',
                26: 'veintiséis'
            })[value] || 'veinti' + spanishSmall[value - 20];
        }
        const tens = Math.floor(value / 10);
        const units = value % 10;
        return spanishTens[tens] + (units ? ' y ' + spanishSmall[units] : '');
    }

    function spanishUnderThousand(value) {
        if (value < 100) return spanishUnderHundred(value);
        if (value === 100) return 'cien';
        const hundreds = Math.floor(value / 100);
        const rest = value % 100;
        return spanishHundreds[hundreds] + (rest ? ' ' + spanishUnderHundred(rest) : '');
    }

    function spanish(value) {
        if (value < 1000) return spanishUnderThousand(value);
        const thousands = Math.floor(value / 1000);
        const rest = value % 1000;
        const head = thousands === 1 ? 'mil' : spanishUnderThousand(thousands) + ' mil';
        return head + (rest ? ' ' + spanishUnderThousand(rest) : '');
    }

    function italianUnderHundred(value) {
        if (value < 20) return italianSmall[value];
        const tens = Math.floor(value / 10);
        const units = value % 10;
        let stem = italianTens[tens];
        if (units === 1 || units === 8) stem = stem.slice(0, -1);
        if (units === 3) return stem + 'tré';
        return stem + (units ? italianSmall[units] : '');
    }

    function italianUnderThousand(value) {
        if (value < 100) return italianUnderHundred(value);
        const hundreds = Math.floor(value / 100);
        const rest = value % 100;
        const head = (hundreds === 1 ? '' : italianSmall[hundreds]) + 'cento';
        return head + (rest ? italianUnderHundred(rest) : '');
    }

    function italian(value) {
        if (value < 1000) return italianUnderThousand(value);
        const thousands = Math.floor(value / 1000);
        const rest = value % 1000;
        const head = thousands === 1 ? 'mille' : italianUnderThousand(thousands) + 'mila';
        return head + (rest ? italianUnderThousand(rest) : '');
    }

    function frenchUnderHundred(value) {
        if (value < 17) return frenchSmall[value];
        if (value < 20) return 'dix-' + frenchSmall[value - 10];
        if (value < 70) {
            const tens = Math.floor(value / 10);
            const units = value % 10;
            if (units === 0) return frenchTens[tens];
            return frenchTens[tens] + (units === 1 ? ' et un' : '-' + frenchSmall[units]);
        }
        if (value < 80) {
            const rest = value - 60;
            return 'soixante' + (rest === 11 ? ' et onze' : '-' + frenchUnderHundred(rest));
        }
        if (value === 80) return 'quatre-vingts';
        return 'quatre-vingt-' + frenchUnderHundred(value - 80);
    }

    function frenchUnderThousand(value) {
        if (value < 100) return frenchUnderHundred(value);
        const hundreds = Math.floor(value / 100);
        const rest = value % 100;
        const head = hundreds === 1 ? 'cent' : frenchSmall[hundreds] + ' cent';
        return head + (rest ? ' ' + frenchUnderHundred(rest) : hundreds > 1 ? 's' : '');
    }

    function french(value) {
        if (value < 1000) return frenchUnderThousand(value);
        const thousands = Math.floor(value / 1000);
        const rest = value % 1000;
        const head = thousands === 1 ? 'mille' : frenchUnderThousand(thousands) + ' mille';
        return head + (rest ? ' ' + frenchUnderThousand(rest) : '');
    }

    function format(value, locale = 'en-US', englishFallback = '') {
        const number = Math.floor(Number(value));
        if (!Number.isFinite(number) || number < 0 || number > 9999) return englishFallback;
        if (locale === 'es-ES') return spanish(number);
        if (locale === 'it-IT') return italian(number);
        if (locale === 'fr-FR') return french(number);
        return englishFallback;
    }

    const api = Object.freeze({ format });
    root.EnglishNextLevelNumberWords = api;
    if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

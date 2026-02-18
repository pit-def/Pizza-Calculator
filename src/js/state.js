export const state = {
    step: 0,
    lang: 'it', // 'it' or 'en'
    data: {
        pizzaType: 'napoletana', // 'napoletana' or 'teglia'
        ballCount: 4,
        ballWeight: 260, // grams
        hydration: 65, // %
        saltPerLiter: 50, // g/L
        fatPerLiter: 0, // g/L
        hoursTotal: 8,
        hoursFridge: 0,
        ambientTemp: 22,
        yeastType: 'fresh' // 'fresh' or 'dry'
    }
};

export const defaults = {
    napoletana: {
        ballWeight: 260,
        hydration: 65,
        saltPerLiter: 50,
        fatPerLiter: 0,
        hoursTotal: 24,
        hoursFridge: 12,
        ambientTemp: 20
    },
    teglia: {
        ballWeight: 600, // Bigger for trays
        hydration: 75,
        saltPerLiter: 45,
        fatPerLiter: 20, // Often has oil
        hoursTotal: 48,
        hoursFridge: 24,
        ambientTemp: 18
    }
};

export function updateState(key, value) {
    if (key in state.data) {
        state.data[key] = value;
    }
}

export function setStep(num) {
    state.step = num;
}

export function toggleLang() {
    state.lang = state.lang === 'it' ? 'en' : 'it';
    return state.lang;
}

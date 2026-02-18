import { PizzaCalculator } from './calculator.js';
import { state, updateState, setStep, toggleLang, defaults } from './state.js';
import { translations } from './i18n.js';

// --- DOM Elements Cache ---
const elements = {
    app: document.getElementById('app'),
    langBtn: document.getElementById('lang-toggle'),
    steps: {
        0: document.getElementById('step-0'),
        1: document.getElementById('step-1'),
        2: document.getElementById('step-2'),
        3: document.getElementById('step-3'),
        4: document.getElementById('step-4'),
    },
    // Dynamic Inputs will be queried on init or demand
};

// --- Initialization ---
function init() {
    console.log("Pizza Wizard Initialized");
    render();
    bindEvents();
}

// --- Event Binding ---
function bindEvents() {
    // Global clicks for navigation and interactions
    document.addEventListener('click', (e) => {
        const target = e.target.closest('[data-action]');
        if (!target) return;

        const action = target.dataset.action;
        const value = target.dataset.value;

        handleAction(action, value, target);
    });

    // Input changes
    document.addEventListener('input', (e) => {
        if (e.target.matches('[data-model]')) {
            const field = e.target.dataset.model;
            let val = parseFloat(e.target.value);

            // Handle constraints
            if (field === 'ballCount' && val < 1) val = 1;

            updateState(field, val);
            updateDisplayValues(field, val);
        }
    });
}

function handleAction(action, value, target) {
    switch (action) {
        case 'set-step':
            goToStep(parseInt(value));
            break;
        case 'toggle-lang':
            toggleLang();
            render();
            break;
        case 'select-style':
            updateState('pizzaType', value);
            // Apply defaults for style
            if (defaults[value]) {
                Object.entries(defaults[value]).forEach(([k, v]) => updateState(k, v));
            }
            syncInputs();
            // Update UI selection visually
            document.querySelectorAll('.style-card').forEach(el => el.classList.remove('selected'));
            target.classList.add('selected');
            break;
        case 'change-count':
            const current = state.data.ballCount;
            const next = value === 'inc' ? current + 1 : Math.max(1, current - 1);
            updateState('ballCount', next);

            // Sync input if it exists (safety check)
            const ballInput = document.querySelector('[data-model="ballCount"]');
            if (ballInput) ballInput.value = next;

            updateDisplayValues('ballCount', next);
            break;
        case 'set-yeast':
            updateState('yeastType', value);
            document.querySelectorAll('.yeast-option').forEach(el => el.classList.remove('selected'));
            target.classList.add('selected');
            break;
        case 'calculate-results':
            calculateAndShow();
            break;
        case 'adjust':
            const field = target.dataset.field;
            const delta = parseFloat(target.dataset.delta);
            const currentVal = state.data[field] || 0;
            const newVal = Math.max(0, currentVal + delta);
            updateState(field, newVal);
            // Sync specific input
            const input = document.querySelector(`[data-model="${field}"]`);
            if (input) input.value = newVal;
            break;
        case 'restart':
            goToStep(0);
            break;
    }
}

// --- Navigation ---
function goToStep(num) {
    // Hide all
    Object.values(elements.steps).forEach(el => {
        if (el) {
            el.classList.remove('active');
            el.style.display = 'none'; // Ensure hidden
        }
    });

    // Show target
    const target = elements.steps[num];
    if (target) {
        target.style.display = 'flex';
        // Small delay for fade-in if we add CSS transitions
        setTimeout(() => target.classList.add('active'), 10);
    }

    setStep(num);
}

// --- Rendering ---
function render() {
    const t = translations[state.lang];

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (t[key]) el.textContent = t[key];
    });

    // Update placeholders or specific attributes if needed
    document.getElementById('lang-toggle').textContent = state.lang.toUpperCase();

    // Sync input values with state (important when switching styles)
    syncInputs();

    // If on Results page, refresh the text
    if (state.step === 4) {
        calculateAndShow();
    }
}

function syncInputs() {
    document.querySelectorAll('[data-model]').forEach(el => {
        const key = el.dataset.model;
        if (state.data[key] !== undefined) {
            el.value = state.data[key];
            updateDisplayValues(key, state.data[key]);
        }
    });

    // Sync Style Cards
    document.querySelectorAll('.style-card').forEach(el => {
        if (el.dataset.value === state.data.pizzaType) el.classList.add('selected');
        else el.classList.remove('selected');
    });

    // Sync Yeast
    document.querySelectorAll('.yeast-option').forEach(el => {
        if (el.dataset.value === state.data.yeastType) el.classList.add('selected');
        else el.classList.remove('selected');
    });
}

function updateDisplayValues(key, val) {
    const display = document.getElementById(`display-${key}`);
    if (display) {
        display.textContent = val;
    }
}

// --- Logic ---
function calculateAndShow() {
    const results = PizzaCalculator.calculate(state.data);

    // Yeast Correction (Fresh vs Dry)
    // Calculator returns Fresh. Dry = Fresh / 3
    let yeastDisplay = results.yeast;
    if (state.data.yeastType === 'dry') {
        yeastDisplay = results.yeast / 3;
    }

    // --- Populating Header & Summary ---
    const t = translations[state.lang];

    // Title
    const pizzaName = state.data.pizzaType === 'napoletana' ? t.napoletanaTitle : t.tegliaTitle;
    document.getElementById('res-pizza-type').textContent = pizzaName;

    // Summary Text (e.g. "4 Balls • 260g • 65% Hydration")
    const balls = state.data.ballCount;
    const w = state.data.ballWeight;
    const hyd = state.data.hydration;
    const summaryText = `${balls} Balls • ${w}g • ${hyd}% Hydration`; // Simple EN default, could be i18n

    // Better i18n for summary
    const ballText = state.lang === 'it' ? 'Panetti' : 'Balls';
    const hydText = state.lang === 'it' ? 'Idratazione' : 'Hydration';
    const totalText = state.lang === 'it' ? 'Totale' : 'Total';

    // Total Weight
    const totalW = results.totalWeight.toFixed(2);

    document.getElementById('res-pizza-summary').innerHTML = `${balls} ${ballText} • ${w}g • ${totalW}kg ${totalText}<br>${hyd}% ${hydText}`;


    // --- Ingredients ---
    document.getElementById('res-flour').textContent = Math.round(results.flour);
    document.getElementById('res-water').textContent = Math.round(results.water);
    document.getElementById('res-salt').textContent = Math.round(results.salt);

    // Oil - Hide if 0
    const oilVal = Math.round(results.fat);
    const oilCard = document.getElementById('card-oil');
    if (oilVal > 0) {
        if (oilCard) {
            oilCard.style.display = 'flex';
            document.getElementById('res-fat').textContent = oilVal;
        }
    } else {
        if (oilCard) oilCard.style.display = 'none';
    }

    // Format Yeast decimals
    const yeastText = (yeastDisplay < 0.1 && yeastDisplay > 0) ? "< 0.1" : yeastDisplay.toFixed(2);
    document.getElementById('res-yeast').textContent = yeastText;

    // --- Timing Info ---
    const rt = state.data.ambientTemp;
    const timeTotal = state.data.hoursTotal;
    const timeFridge = state.data.hoursFridge;
    const timeRoom = timeTotal - timeFridge; // Simple calc

    // i18n for timing
    const h = "h";
    const roomLabel = state.lang === 'it' ? 'Ambiente' : 'Room';
    const fridgeLabel = state.lang === 'it' ? 'Frigo' : 'Fridge'; // or Cold

    // Display
    // "24h Total"
    // "8h Room + 16h Fridge"
    document.getElementById('res-timing-total').innerText = `${timeTotal}${h} Total`;

    if (timeFridge > 0) {
        document.getElementById('res-timing-breakdown').textContent =
            `${timeRoom}${h} ${roomLabel} + ${timeFridge}${h} ${fridgeLabel}`;
    } else {
        document.getElementById('res-timing-breakdown').textContent =
            `${timeTotal}${h} ${roomLabel} (${rt}°C)`;
    }

    // Go to results step
    goToStep(4);
}

// Start
document.addEventListener('DOMContentLoaded', init);

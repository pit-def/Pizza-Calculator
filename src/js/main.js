import { PizzaCalculator } from './calculator.js';
import { UIController } from './ui.js';

const ui = new UIController();

function handleCalculation() {
    const inputs = ui.getInputs();

    // Update UI badges immediately (reactive feel)
    ui.updateDisplays(inputs);

    // Calculate
    const results = PizzaCalculator.calculate(inputs);

    // Update Results
    ui.updateResults(results);
}

function init() {
    console.log("Pizza Calculator Pro Initialized");

    // Add Listeners to all inputs for real-time calculation
    const inputs = [
        'pizzaType', 'ballCount', 'ballWeight', 'hydration',
        'salt', 'fat', 'totalHours', 'fridgeHours', 'temp'
    ];

    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', () => {
                handleCalculation();
                // Haptic Feedback for Mobile feel
                if (navigator.vibrate && (el.type === 'range')) {
                    navigator.vibrate(5); // Ultra short tick
                }
            });
            el.addEventListener('change', handleCalculation); // for Select
        }
    });

    // Stepper Handlers
    const btnDecr = document.getElementById('btnDecr');
    const btnIncr = document.getElementById('btnIncr');
    const ballInput = document.getElementById('ballCount');

    if (btnDecr && ballInput) {
        btnDecr.addEventListener('click', () => {
            let val = parseInt(ballInput.value) || 0;
            if (val > 1) {
                ballInput.value = val - 1;
                handleCalculation();
            }
        });
    }

    if (btnIncr && ballInput) {
        btnIncr.addEventListener('click', () => {
            let val = parseInt(ballInput.value) || 0;
            ballInput.value = val + 1;
            handleCalculation();
        });
    }

    // Initial Calc
    handleCalculation();
}

// Start
document.addEventListener('DOMContentLoaded', init);

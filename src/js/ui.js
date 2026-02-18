/**
 * UI Controller
 * Handles all DOM interactions, formatting, and view updates.
 */
export class UIController {
    constructor() {
        this.elements = {
            // Inputs
            pizzaType: document.getElementById('pizzaType'),
            ballCount: document.getElementById('ballCount'),
            ballWeight: document.getElementById('ballWeight'),
            hydration: document.getElementById('hydration'),
            salt: document.getElementById('salt'),
            fat: document.getElementById('fat'),
            totalHours: document.getElementById('totalHours'),
            fridgeHours: document.getElementById('fridgeHours'),
            temp: document.getElementById('temp'),

            // Displays (Badges for sliders)
            hydrationVal: document.getElementById('hydrationVal'),
            saltVal: document.getElementById('saltVal'),
            fatVal: document.getElementById('fatVal'),

            // Stepper Buttons
            btnDeccr: document.getElementById('btnDecr'),
            btnIncr: document.getElementById('btnIncr'),

            // Result Fields
            resFlour: document.getElementById('resFlour'),
            resWater: document.getElementById('resWater'),
            resSalt: document.getElementById('resSalt'),
            resFat: document.getElementById('resFat'),
            resYeast: document.getElementById('resYeast'),

            // Summary Fields (Sticky/Header)
            summaryTotalWeight: document.getElementById('summaryTotalWeight'),
            summaryTotalWeightMini: document.getElementById('summaryTotalWeightMini'),
            summaryBallCount: document.getElementById('summaryBallCount')
        };
    }

    getInputs() {
        return {
            pizzaType: this.elements.pizzaType ? this.elements.pizzaType.value : 'napoletana',
            ballCount: parseInt(this.elements.ballCount.value) || 1,
            ballWeight: parseFloat(this.elements.ballWeight.value) || 0,
            hydration: parseFloat(this.elements.hydration.value) || 0,
            saltPerLiter: parseFloat(this.elements.salt.value) || 0,
            fatPerLiter: parseFloat(this.elements.fat.value) || 0,
            hoursTotal: parseFloat(this.elements.totalHours.value) || 0,
            hoursFridge: parseFloat(this.elements.fridgeHours.value) || 0,
            ambientTemp: parseFloat(this.elements.temp.value) || 0,
        };
    }

    updateDisplays(inputs) {
        // Update slider badges
        if (this.elements.hydrationVal) this.elements.hydrationVal.textContent = inputs.hydration + '%';
        if (this.elements.saltVal) this.elements.saltVal.textContent = inputs.saltPerLiter + 'g';
        if (this.elements.fatVal) this.elements.fatVal.textContent = inputs.fatPerLiter + 'g';
    }

    updateResults(results) {
        // Helper for formatting
        const fmt = (num) => Math.round(num);
        const fmtDec = (num) => {
            if (num < 0.01 && num > 0) return '< 0.01';
            return num.toFixed(2).replace('.', ',');
        };

        this._setText(this.elements.resFlour, fmt(results.flour));
        this._setText(this.elements.resWater, fmt(results.water));
        this._setText(this.elements.resSalt, fmt(results.salt));
        this._setText(this.elements.resFat, fmt(results.fat));
        this._setText(this.elements.resYeast, fmtDec(results.yeast));

        // Update Summary
        this._setText(this.elements.summaryBallCount, results.ballCount);
        this._setText(this.elements.summaryTotalWeight, results.totalWeight.toFixed(2) + ' kg');
        // Update Mini Summary (Mobile/Header)
        this._setText(this.elements.summaryTotalWeightMini, results.totalWeight.toFixed(2) + ' kg');
    }

    _setText(element, text) {
        if (element) {
            // Fade effect could be added here
            element.textContent = text;
        }
    }
}

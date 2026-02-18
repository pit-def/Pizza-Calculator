/**
 * Pizza Calculator Engine
 * Encapsulates the mathematical logic for pizza dough calculation.
 * 
 * Logic preserved 1:1 from original script.js but with professional variable naming.
 */
export class PizzaCalculator {
    /**
     * Calculates dough ingredients based on input parameters.
     * @param {Object} params - The input parameters.
     * @param {number} params.ballCount - Number of dough balls (r).
     * @param {number} params.ballWeight - Weight of each ball in grams (e).
     * @param {number} params.hydration - Hydration percentage (e.g., 60 for 60%) (t).
     * @param {number} params.saltPerLiter - Salt in g/L of water (l).
     * @param {number} params.fatPerLiter - Oil/Fat in g/L of water (d).
     * @param {number} params.hoursTotal - Total fermentation time in hours (lievTot).
     * @param {number} params.hoursFridge - Time in fridge in hours (frigo).
     * @param {number} params.ambientTemp - Ambient temperature in Celsius (gradi).
     * @param {string} params.pizzaType - 'napoletana' or 'teglia' (pizzaTipo).
     * @returns {Object} Calculated ingredients { flour, water, salt, fat, yeast }.
     */
    static calculate(params) {
        // Unpack and sanitize inputs to numbers
        const r = params.ballCount || 1;
        const e = params.ballWeight || 0;
        const t = params.hydration || 0; // passed as 60, 65 etc.
        const l = params.saltPerLiter || 0;
        const lievTot = params.hoursTotal || 0;
        const frigo = params.hoursFridge || 0;
        const gradi = params.ambientTemp || 0;
        const d = params.fatPerLiter || 0;
        const pizzaTipo = params.pizzaType || 'napoletana';

        // --- Core Logic (From Original script.js) ---

        // Booleano pizza in teglia?
        const isTeglia = (pizzaTipo === 'teglia');

        // Calcoli intermedi
        const u = r * e;        // Total Mass

        // Temperature correction factor
        const n = gradi * (1 - 0.25 * (isTeglia ? 1 : 0));

        // Effective time (Fridge correction)
        const Ctime = lievTot - 0.9 * frigo;

        // Denominatore principale (C)
        const C = t * (l + d) + 1000 * (t + 100);

        // Safety check to avoid division by zero
        if (C === 0) {
            return { flour: 0, water: 0, salt: 0, fat: 0, yeast: 0 };
        }

        // Coefficiente di fermentazione (h)
        const denominatorH = (4.2 * t - 80 - 0.0305 * t * t) * Math.pow(n, 2.5) * Math.pow(Ctime, 1.2);

        const h = (denominatorH !== 0)
            ? (2250 * (1 + l / 200) * (1 + d / 300)) / denominatorH
            : 0;

        // Calcolo ingredienti
        const farina = (100000 * u) / C;
        const acqua = (1000 * t * u) / C;
        const sale = (l * t * u) / C;
        const grassi = (d * t * u) / C;
        const lievito = farina * h;

        return {
            flour: farina,
            water: acqua,
            salt: sale,
            fat: grassi,
            yeast: lievito,
            // Return metadata for summary
            totalWeight: u / 1000,
            ballCount: r
        };
    }
}

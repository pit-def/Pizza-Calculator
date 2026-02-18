# Il Modello Matematico della Pizza

Questo documento scompone la logica matematica utilizzata nel calcolatore per determinare le quantità gli ingredienti e, in particolare, la quantità di lievito necessaria in funzione delle variabili ambientali.

## 1. Variabili di Input

Il sistema accetta i seguenti parametri fondamentali:
*   **$R$ (Panielli)**: Numero di panetti desiderati.
*   **$E$ (Peso)**: Peso del singolo panetto in grammi.
*   **$T$ (Idratazione)**: Percentuale di acqua su farina (es. 60%).
*   **$L$ (Sale)**: Quantità di sale in grammi per Litro d'acqua.
*   **$D$ (Grassi/Olio)**: Quantità di grassi in grammi per Litro d'acqua.
*   **$Tempo_{tot}$**: Tempo totale di lievitazione in ore.
*   **$Tempo_{frigo}$**: Tempo trascorso in frigorifero in ore.
*   **$Temp_{amb}$**: Temperatura ambiente in °C.
*   **$Tipo$**: Napoletana o Teglia.

## 2. Massa Totale e Bilanciamento Ingredienti

Il primo passo è calcolare la massa totale dell'impasto necessaria ($U$):
$$U = R \times E$$

Per determinare le quantità dei singoli ingredienti (Farina, Acqua, Sale, Grassi), il calcolatore risolve un sistema basato sulla "Percentuale del Panettiere" estesa, convertendo le unità "g/L" in proporzioni sulla farina.

Il **denominatore di conversione ($C$)** è calcolato come:
$$C = T \cdot (L + D) + 1000 \cdot (T + 100)$$

Da qui, le formule per gli ingredienti sono:

*   **Farina ($F_{arina}$)**:
    $$F_{arina} = \frac{100,000 \times U}{C}$$
*   **Acqua ($W$)**:
    $$W = \frac{1000 \times T \times U}{C}$$
*   **Sale ($S$)**:
    $$S = \frac{L \times T \times U}{C}$$
*   **Grassi ($G$)**:
    $$G = \frac{D \times T \times U}{C}$$

*Nota: Queste formule garantiscono che la somma degli ingredienti sia esattamente uguale a $U$.*

## 3. L'Algoritmo del Lievito

Il cuore del calcolatore è la formula empirica per la quantità di lievito di birra fresco. Questa formula tiene conto di inibitori (sale, grassi) e acceleratori/rallentatori (idratazione, temperatura, tempo).

La quantità di lievito ($Y$) è calcolata come:
$$Y = F_{arina} \times h$$

Dove $h$ (coefficiente di lievitazione) è definito da:

$$h = \frac{2250 \cdot (1 + \frac{L}{200}) \cdot (1 + \frac{D}{300})}{P(T) \cdot Temp_{eff}^{2.5} \cdot Tempo_{eff}^{1.2}}$$

Analizziamo i componenti di questa formula:

### A. I Fattori Inibitori (Numeratore)
*   $(1 + \frac{L}{200})$: Il sale inibisce il lievito. Più sale c'è, più alto è il fattore, più lievito serve.
*   $(1 + \frac{D}{300})$: I grassi possono incapsulare i lieviti o rallentare la formazione del glutine, richiedendo una leggera compensazione.
*   **2250**: Costante di base empirica per la forza del lievito.

### B. I Fattori Ambientali (Denominatore)

Il denominatore è composto da tre parti che riducono la quantità di lievito necessaria man mano che aumentano (più idratazione/caldo/tempo = meno lievito).

1.  **Polinomio dell'Idratazione ($P(T)$)**:
    $$P(T) = 4.2 T - 80 - 0.0305 T^2$$
    Questa curva quadratica modella come l'acqua libera faciliti la mobilità e l'attività del lievito.

2.  **Temperatura Efficace ($Temp_{eff}$)**:
    $$Temp_{eff} = Temp_{amb} \times K_{tipo}$$
    Dove $K_{tipo}$ è **1** per la Pizza Napoletana e **0.75** per la Teglia.
    *   *Significato*: Per la pizza in teglia, la formula riduce virtualmente la temperatura del 25%. Poiché la temperatura è al denominatore, una temperatura più bassa risulta in un numero più piccolo, che fa **aumentare** il risultato finale ($h$). Quindi, a parità di condizioni, **la teglia riceve più lievito**.
    *   Il fattore agisce con potenza **2.5**, indicando una sensibilità molto alta alle variazioni di temperatura.

3.  **Tempo Efficace ($Tempo_{eff}$)**:
    $$Tempo_{eff} = Tempo_{tot} - 0.9 \times Tempo_{frigo}$$
    Questo passaggio normalizza le ore di frigorifero in ore a temperatura ambiente.
    *   Sottraendo il 90% del tempo frigo, si assume che **10 ore di frigo equivalgano a 1 ora a temperatura ambiente** in termini di maturazione/lievitazione.
    *   Il tempo agisce con potenza **1.2**, una relazione leggermente più che lineare.

## Riassunto Logico

1.  Si calcola quanto impasto serve.
2.  Si derivano le quantità di base (Farina, Acqua, etc.) usando le proporzioni.
3.  Si calcola la "potenza" necessaria del lievito basandosi su quanto l'ambiente è favorevole (caldo, umido) o ostile (sale, grassi) e quanto tempo ha a disposizione.

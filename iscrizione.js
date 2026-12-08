// Invio delle iscrizioni al foglio Google, condiviso da tutti i tornei.
// Il nome del gioco è scritto nell'attributo data-gioco del modulo.
const URL_GOOGLE_SCRIPT = "https://script.google.com/macros/s/AKfycbxzK_mOdxYdcwD70xSl9dfs-GfYHzAqOXTRqOewUCwmzIFB6X8uCHztB2sXtrX2Raql/exec";
const CHIUSURA_ISCRIZIONI = new Date('2026-12-21T23:59:59');

const form = document.getElementById('formIscrizione');
const button = document.getElementById('btnInvia');
const messaggio = document.getElementById('messaggio');
const testoBottone = button.textContent;

// Mostra l'esito in un riquadro e lo porta a schermo.
function mostra(testo, errore = false) {
    messaggio.textContent = testo;
    messaggio.classList.toggle('errore', errore);
    messaggio.scrollIntoView({ block: 'nearest' });
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (new Date() > CHIUSURA_ISCRIZIONI) {
        mostra('Spiacenti, le iscrizioni si sono chiuse il 21 dicembre 2026.', true);
        return;
    }

    const valore = (id) => {
        const campo = document.getElementById(id);
        return campo ? campo.value.trim() : '';
    };

    // Apps Script riceve questi campi tramite e.parameter.
    const payload = new URLSearchParams({
        nome: valore('nome'),
        cognome: valore('cognome'),
        eta: valore('eta'),
        email: valore('email'),
        gioco: form.dataset.gioco,
        compagno: valore('nome_compagno') || '-'
    });

    button.disabled = true;
    button.textContent = 'Invio in corso…';
    messaggio.textContent = '';

    // Con no-cors il browser non può leggere la risposta dello script.
    fetch(URL_GOOGLE_SCRIPT, { method: 'POST', mode: 'no-cors', body: payload })
        .then(() => {
            mostra('Richiesta inviata: iscrizione a ' + form.dataset.gioco + '.');
            form.reset();
        })
        .catch(() => {
            mostra('Invio non riuscito. Controlla la connessione e riprova.', true);
        })
        .finally(() => {
            button.disabled = false;
            button.textContent = testoBottone;
        });
});

# Corso React – Giorno 5

## Esercizi pratici su useEffect 

### Esercizio 1 – Titolo dinamico

Crea un componente Counter che usa useState per contare i click.
Usa useEffect per sincronizzare document.title con il valore del contatore (es. 'Click: 3').
Il titolo deve aggiornarsi ogni volta che cambia il contatore. 


### Esercizio 2 – Timer con cleanup

Crea un timer che incrementa un contatore ogni secondo usando setInterval.
Attiva il timer al mount e fermalo al click di un bottone 'Stop'.
Assicurati di fare cleanup nel return dell'useEffect per evitare memory leak.


### Esercizio 3 – Listener di resize con cleanup

Crea un componente che mostri la larghezza della finestra.
Usa useEffect per aggiungere un listener 'resize' su window.
Aggiorna lo stato alla variazione e rimuovi il listener nel cleanup.


### Esercizio 4 – Fetch con AbortController

Crea un componente che fetcha i dettagli di un prodotto quando cambia un 'productId' nello stato.
Usa useEffect con AbortController per abortire la fetch se il componente si smonta o il productId cambia rapidamente.
Gestisci loading, data ed errori.


### Esercizio 5 – Split di effetti e localStorage

Crea un form di preferenze con tema ('light'/'dark') e lingua ('it'/'en').
Usa un primo useEffect per caricare le preferenze da localStorage al mount.
Usa un secondo useEffect per salvare le preferenze ad ogni modifica.


### Esercizio 6 – useLayoutEffect per evitare flicker (bonus)

Crea una lista scrollabile filtrabile per categoria.
Quando cambia il filtro, scorri in cima alla lista prima del paint per evitare flicker.
Usa useLayoutEffect e una ref al contenitore.



















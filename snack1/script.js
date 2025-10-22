/*
Snack 1
Crea un array composto da 10 automobili. 
Ogni oggetto automobile avrà le seguenti proprietà: marca, modello e alimentazione (benzina, diesel, gpl, elettrico, metano). 
Dividi le automobili in 3 array separati: nel primo array solo le auto a benzina, 
nel secondo solo le auto a diesel, 
nel terzo il resto delle auto. 
Infine stampa separatamente i 3 array.
*/

//array di oggetti di macchine
const macchine = [
    { marca: 'Fiat', modello: 'Panda', alimentazione: 'benzina' },
    { marca: 'Volkswagen', modello: 'Golf', alimentazione: 'diesel' },
    { marca: 'Tesla', modello: 'Model 3', alimentazione: 'elettrica' },
    { marca: 'BMW', modello: 'Serie 1', alimentazione: 'diesel' },
    { marca: 'Toyota', modello: 'Yaris', alimentazione: 'ibrida' },
    { marca: 'Renault', modello: 'Clio', alimentazione: 'benzina' },
    { marca: 'Audi', modello: 'A3', alimentazione: 'benzina' },
    { marca: 'Nissan', modello: 'Leaf', alimentazione: 'elettrica' },
    { marca: 'Hyundai', modello: 'Ioniq', alimentazione: 'ibrida' },
    { marca: 'Peugeot', modello: '208', alimentazione: 'diesel' }
];
//array di auto a seconda dell'alimentazione usando filter
//benzina
const benzina = macchine.filter((auto) => {
    return auto.alimentazione === 'benzina'
})
console.log(benzina);
//diesel
const diesel = macchine.filter((auto) => {
    return auto.alimentazione === 'diesel'
})
console.log(diesel);
//altreAlimentazioni
const altreAlimentazioni = macchine.filter((auto) =>
    auto.alimentazione !== 'benzina' && auto.alimentazione !== 'diesel'
);
console.log(altreAlimentazioni);

//stesso procedimento ma con cilo for
const soloBenzina = []
for (let i = 0; i < macchine.length; i++) {
    const auto = macchine[i]
    if (macchine[i].alimentazione === 'benzina') {
        soloBenzina.push(auto)
    }
}
console.log(soloBenzina);
//stesso procedimento va fatto per le altre categorie di auto...

// Esempio base

// var ms = require ("ms")
// let tempo = 60000
// tempo = ms(tempo)

// console.log(tempo)

// Esempio più complesso

const ms = require('ms')
const durate = [500, 4500, 120000, 7200000, 172800000]

console.log('--- Conversione durate ---')

durate.forEach((tempo) => {
    const formatoBreve = ms(tempo);
    const formatoEsteso= ms(tempo, { long: true });

    console.log(`${tempo} ms -> ${formatoBreve} (${formatoEsteso})`);   
});
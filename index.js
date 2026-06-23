const _ = require('lodash');

// Um comando simples usando o lodash
const resultado = _.defaults({ 'a': 1 }, { 'a': 3, 'b': 2 });
console.log("Projeto rodando com sucesso. Resultado:", resultado);

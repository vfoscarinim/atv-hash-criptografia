const crypto = require('crypto');

// Texto original para hash SHA-1
const textoOriginal = 'Segurança da informação é uma prioridade.';

// Gerando hash SHA-1
const hash = crypto.createHash('sha1').update(textoOriginal).digest('hex');

console.log(`O hash SHA-1 para "${textoOriginal}" é: ${hash}`);


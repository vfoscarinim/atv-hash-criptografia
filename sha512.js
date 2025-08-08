const crypto = require('crypto');

// Texto original para hash SHA-512
const textoOriginal = 'Blockchain e criptomoedas usam algoritmos de hash robustos.';

// Gerando hash SHA-512
const hash = crypto.createHash('sha512').update(textoOriginal).digest('hex');

console.log(`O hash SHA-512 para "${textoOriginal}" é: ${hash}`);

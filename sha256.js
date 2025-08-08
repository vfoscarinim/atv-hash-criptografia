const crypto = require('crypto');

// Texto original para hash SHA-256
const textoOriginal = 'Minha senha secreta 123';

// Gerando hash SHA-256
const hash = crypto.createHash('sha256').update(textoOriginal).digest('hex');

console.log(`O hash SHA-256 para "${textoOriginal}" é: ${hash}`);


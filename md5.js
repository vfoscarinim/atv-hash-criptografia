const crypto = require('crypto');

// Texto original que será transformado em hash
const textoOriginal = 'Criptografia é fascinante.';

// Criando o hash MD5
const hash = crypto.createHash('md5').update(textoOriginal).digest('hex');

console.log(`O hash MD5 para "${textoOriginal}" é: ${hash}`);

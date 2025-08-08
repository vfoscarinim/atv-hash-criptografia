const crypto = require("crypto");

const algorithm = "aes-256-cbc";
const password = "minha_senha_segura";
const key = crypto.scryptSync(password, "salt", 32);
const iv = crypto.randomBytes(16); // Vetor de inicialização

const data = "exemplo";

// Criptografando
const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update(data, "utf8", "hex");
encrypted += cipher.final("hex");

// Descriptografando
const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, "hex", "utf8");
decrypted += decipher.final("utf8");

console.log("Criptografado:", encrypted);
console.log("Descriptografado:", decrypted);

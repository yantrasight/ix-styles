import crypto from 'node:crypto'; import fs from 'node:fs';
const k = crypto.generateKeyPairSync('ed25519'); fs.writeFileSync('keys/ix-styles-1.pub.pem', k.publicKey.export({ type: 'spki', format: 'pem' }));
console.log(k.privateKey.export({ type: 'pkcs8', format: 'pem' }));

// node tools/make-key.mjs <id>: writes keys/<id>.pub.pem and prints the PRIVATE key to stdout once.
// Only tools/key-init.ps1 runs this: it pipes stdout straight into a DPAPI-protected file, so the key is never shown or kept in clear.
import crypto from 'node:crypto'; import fs from 'node:fs';
const id = process.argv[2] || 'ix-styles-2'; const k = crypto.generateKeyPairSync('ed25519');
fs.writeFileSync(`keys/${id}.pub.pem`, k.publicKey.export({ type: 'spki', format: 'pem' }));
process.stdout.write(k.privateKey.export({ type: 'pkcs8', format: 'pem' }));

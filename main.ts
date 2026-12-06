const fs = require('fs');
const path = require('path');

// The joke: call a $46k capitulation "seller exhaustion" and still call $48k a defended shelf.
const text = 'BTC close on 7 December: $48,320. The $46k capitulation flush exhausts sellers, and spot bids defend the $48k shelf into the weekly close.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');

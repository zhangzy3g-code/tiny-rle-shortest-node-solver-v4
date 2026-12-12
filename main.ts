import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
for (const file of readdirSync('/input')) {
    writeFileSync('/output/' + file.slice(0, -2) + 'out', readFileSync('/input/' + file, 'utf8').replace(/^.+\n|(\w)\1*/g, (m, c) => c ? m.length + c : ''));
}

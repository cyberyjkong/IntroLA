import fs from 'node:fs';
import path from 'node:path';

export const files = [5, 5, 6].flatMap((count, part) =>
  Array.from({length: count}, (_, i) => `chapters/part_0${part+1}/p${part+1}_ch0${i+1}.tex`));
const originals = new Map();
const edits = new Map();
export function read(file) {
  if (!originals.has(file)) {
    const raw = fs.readFileSync('temp/backup_foundations_review/' + file, 'utf8');
    originals.set(file, raw);
    edits.set(file, raw.replace(/\r\n/g, '\n'));
  }
  return edits.get(file);
}
export function change(ch, before, after) {
  const file = files[ch-1] ?? ch;
  const old = read(file);
  const first = old.indexOf(before);
  if (first < 0 || first !== old.lastIndexOf(before)) throw Error(file + ': ' + before.slice(0,120));
  edits.set(file, old.slice(0, first) + after + old.slice(first + before.length));
}
export function before(ch, anchor, body) {
  change(ch, anchor, body.trim() + '\n\n' + anchor);
}
export function after(ch, anchor, body) {
  change(ch, anchor, anchor + '\n\n' + body.trim());
}
export function line(ch, prefix, replacement) {
  const file = files[ch-1] ?? ch;
  const matches = read(file).split('\n').filter(line => line.startsWith(prefix));
  if (matches.length !== 1) throw Error(file + ': ' + prefix + ' -> ' + matches.length);
  change(ch, matches[0], replacement);
}
export function removeChecks() {
  for (const [i, file] of files.entries()) {
    const check = read(file).split('\n').find(line => line.includes('textbf{动手核对。}'));
    if (!check) throw Error('Missing source check ' + file);
    change(i+1, check+'\n\n', '');
  }
}
export function save() {
  for (const [file, content] of edits) {
    const original = originals.get(file);
    fs.writeFileSync(file, original.includes('\r\n') ? content.replace(/\n/g, '\r\n') : content);
  }
}


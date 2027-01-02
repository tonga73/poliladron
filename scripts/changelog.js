// Genera CHANGELOG.md y la versión de package.json desde CHANGES, en public/index.html.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), html = fs.readFileSync(path.join(root, 'public/index.html'), 'utf8');
const src = html.slice(html.indexOf('const CHANGES=') + 14, html.indexOf('/* fin de versiones */')).trim().replace(/;$/, '');
const changes = new Function('return ' + src)();
fs.writeFileSync(path.join(root, 'CHANGELOG.md'), '# Cambios\n\n' + changes.map(x => `## ${x.v} (${x.d}): ${x.t}\n\n${x.c.map(c => '- ' + c).join('\n')}\n`).join('\n'));
const pkg = path.join(root, 'package.json'), p = JSON.parse(fs.readFileSync(pkg));
p.version = changes[0].v;
fs.writeFileSync(pkg, JSON.stringify(p, null, 2) + '\n');
console.log('Versión', p.version);

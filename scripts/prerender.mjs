import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { render } from '../.prerender/entry-server.js';

const indexUrl = new URL('../dist/index.html', import.meta.url);
const template = await readFile(indexUrl, 'utf8');
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) throw new Error('O ponto de montagem do React não foi encontrado no HTML.');

function page(html, pathname, expected) {
  const markup = render(pathname);
  if (!markup.includes(expected) || !markup.includes('<h1')) {
    throw new Error(`Conteúdo ausente na pré-renderização de ${pathname}`);
  }
  return html.replace(placeholder, () => `<div id="root">${markup}</div>`);
}

const title = 'Cartão de visita | Bonvino &amp; Pereira Sociedade de Advogados';
const description = 'Advocacia técnica e estratégica em São Paulo, SP. Salve o contato do escritório ou fale pelo WhatsApp.';
const cardTemplate = template
  .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
  .replace(/(property="og:title" content=")[^"]+"/, `$1${title}"`)
  .replace(/((?:name="description"|property="og:description") content=")[^"]+"/g, `$1${description}"`)
  .replace(/((?:rel="canonical" href|property="og:url" content)="[^"]+\/)"/g, '$1cartao"')
  .replace(/<noscript>.*?<\/noscript>/, '<noscript>Ative o JavaScript para salvar contatos e compartilhar o cartão.</noscript>');

const cardDir = new URL('./cartao/', indexUrl);
await mkdir(cardDir, { recursive: true });
await writeFile(new URL('index.html', cardDir), page(cardTemplate, '/cartao', 'Compartilhar cartão'));
await writeFile(indexUrl, page(template, '/', 'Terceiro Setor'));
await rm(new URL('../.prerender/', import.meta.url), { recursive: true, force: true });
console.log('HTML institucional pré-renderizado; o navegador hidrata apenas a interatividade.');

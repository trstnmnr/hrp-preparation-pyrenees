import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'index.html');
const robotsPath = path.join(root, 'robots.txt');
const manifestPath = path.join(root, 'publication-manifest.json');
const html = fs.readFileSync(htmlPath, 'utf8');
const robots = fs.readFileSync(robotsPath, 'utf8');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const errors = [];
const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');

function requireCondition(condition, message) {
  if (!condition) errors.push(message);
}

requireCondition(html.startsWith('<!doctype html>'), 'Le document doit commencer par un doctype HTML.');
requireCondition(html.includes('<html lang="fr">'), 'La langue française doit être déclarée.');
requireCondition(html.includes('<title>Carte mentale HRP</title>'), 'Le titre attendu est absent.');
requireCondition(html.includes('<meta name="description"'), 'La description de partage est absente.');
requireCondition(html.includes('<meta property="og:title"'), 'Le titre de prévisualisation sociale est absent.');
requireCondition(
  html.includes('<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">'),
  'La protection noindex est absente.'
);
requireCondition(html.includes('<meta name="referrer" content="no-referrer">'), 'La politique no-referrer est absente.');
requireCondition(html.includes("connect-src 'none'"), 'La politique CSP ne bloque pas les connexions applicatives.');
requireCondition(!html.includes("'unsafe-eval'"), 'La politique CSP autorise encore unsafe-eval.');
requireCondition(!html.includes('<iframe'), 'La version Sites ne doit pas utiliser l’ancienne enveloppe iframe.');
requireCondition(!/<form\b/i.test(html), 'Un formulaire inattendu est présent.');
requireCondition(!/\b(?:mailto|tel):/i.test(html), 'Une adresse électronique ou un téléphone est directement exposé.');
requireCondition(robots.trim() === 'User-agent: *\nDisallow: /', 'robots.txt doit refuser toute exploration.');
requireCondition(
  ['approved_source_for_sites', 'published_temporarily', 'draft_update_ready'].includes(manifest.status),
  'Le statut de validation du manifeste est incorrect.'
);
requireCondition(manifest.publish_access === 'public', 'Le mode de publication prévu doit être public.');
requireCondition(
  manifest.withdraw_access === 'custom_owner_only',
  'Le mode de retrait prévu doit réserver le site au propriétaire.'
);
requireCondition(
  manifest.temporary_public.withdraw_at === '2026-08-31T12:00:00+02:00',
  'L’échéance de retrait validée est absente ou incorrecte.'
);
requireCondition(Buffer.byteLength(html) < 2_000_000, 'Le fichier HTML dépasse la limite locale de 2 Mo.');
requireCondition(
  sha256(html) === manifest.source_provenance.index_sha256,
  'Le fichier index.html ne correspond plus à l’empreinte validée dans le manifeste.'
);

const externalScripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/gi)].map(match => match[1]);
const allowedScripts = new Set([
  'https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js',
  'https://unpkg.com/@floating-ui/core@1.7.3/dist/floating-ui.core.umd.min.js',
  'https://unpkg.com/@floating-ui/dom@1.7.4/dist/floating-ui.dom.umd.min.js',
  'https://unpkg.com/lucide@1.17.0/dist/umd/lucide.js'
]);
requireCondition(externalScripts.length === allowedScripts.size, 'Le nombre de scripts externes a changé.');
for (const source of externalScripts) {
  requireCondition(allowedScripts.has(source), `Script externe non autorisé : ${source}`);
}

const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(script => script.trim());
for (const [index, script] of inlineScripts.entries()) {
  try {
    new Function(script);
  } catch (error) {
    errors.push(`Erreur de syntaxe dans le script intégré ${index + 1} : ${error.message}`);
  }
}

const activeCode = inlineScripts.join('\n');
const forbiddenApis = [
  'document.cookie',
  'localStorage',
  'sessionStorage',
  'navigator.geolocation',
  'getUserMedia',
  'XMLHttpRequest',
  'WebSocket',
  'sendBeacon'
];
for (const api of forbiddenApis) {
  requireCondition(!activeCode.includes(api), `API sensible ou persistante détectée : ${api}`);
}

const resourceLinks = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map(match => match[1]);
for (const href of resourceLinks) {
  requireCondition(href.startsWith('https://'), `Lien de ressource non HTTPS : ${href}`);
}

const ids = [...html.matchAll(/\bid="([^"]+)"/gi)].map(match => match[1]);
const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
requireCondition(duplicateIds.length === 0, `Identifiants HTML dupliqués : ${duplicateIds.join(', ')}`);
for (const expectedId of ['hrp-mindmap', 'hrp-route-map', 'map-dialog', 'hrp-search', 'resource-library']) {
  requireCondition(ids.includes(expectedId), `Composant principal absent : ${expectedId}`);
}

if (errors.length) {
  console.error(`ÉCHEC (${errors.length} problème${errors.length > 1 ? 's' : ''})`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log('Contrôle local réussi');
console.log(`- ${inlineScripts.length} scripts intégrés : syntaxe valide`);
console.log(`- ${externalScripts.length} scripts externes : liste autorisée`);
console.log(`- ${resourceLinks.length} liens de ressources : HTTPS`);
console.log('- aucune collecte, persistance ou géolocalisation détectée');
const statusLabels = {
  approved_source_for_sites: 'validé pour envoi vers Sites',
  published_temporarily: 'publié temporairement',
  draft_update_ready: 'mise à jour locale prête à tester'
};
console.log(`- statut : ${statusLabels[manifest.status]}`);

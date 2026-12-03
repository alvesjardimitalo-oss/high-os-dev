// Parte do SITE do painel de conversões: o chat registra eventos e a política de privacidade explica a coleta.
// (O painel em si fica no sistema, repositório italo-alves-ti.)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const ler = (p) => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
const site = ler('assets/js/site.js');
assert(site.includes('iniciarMetricas(raiz)') && site.includes("registrarEvento('chat_aberto')"), 'Chat não instrumentado');
assert(ler('politica-de-privacidade.html').includes('Métricas de uso opcionais'), 'Informação de privacidade não gerada');
console.log('OK: métricas do site instrumentadas e explicadas na política de privacidade.');

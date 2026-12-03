# Sites da Ítalo InfoTec e da Karen

Repositório dos **sites públicos** publicados em **https://italoinfotec.com.br/**:

- **Ítalo InfoTec:** página inicial, serviços, problemas, dicas, ferramentas, acompanhar OS, Discord.
- **Karen Martins Cosméticos:** `karen/` (loja, perfumes, roleta, pedidos, consórcio, Discord) e `sacola-misteriosa/`.

O **sistema** da assistência (OS, orçamentos, notas, painel de pedidos, consórcios e sacolas) **não fica aqui**: continua no repositório `italo-alves-ti`, publicado em https://alvesjardimitalo-oss.github.io/italo-alves-ti/sistema.html. O link "área técnica" do rodapé abre `sistema.html` deste site, que só redireciona para lá. O código dos bots do Discord também continua no `italo-alves-ti`.

Este repositório antes era o `high-os-dev` (cópia de testes do High OS). O código antigo continua no histórico do Git.

## Editar o site (sem programar)

O conteúdo editável fica em **`conteudo/`**. Altere esses arquivos pelo GitHub e faça commit na `main`; a ação **Gerar site** refaz as páginas.

| Arquivo | O que controla |
|---|---|
| `site.json` | WhatsApp, e-mail, horário, região, links do Google/Instagram, texto e foto do "Sobre", plano anual |
| `cidades.json` | cidades atendidas (cada uma vira uma página própria no Google) |
| `precos.json` | tabela "a partir de" (fica escondida enquanto os valores estiverem vazios) |
| `galeria.json` | fotos de antes e depois (fotos em `assets/galeria/`) |
| `avaliacoes.json` | avaliações; a ação **Avaliações do Discord no site** atualiza todo dia |
| `artigos.json` | dicas e artigos |
| `sintomas.json` | situações do Alvesinho na página inicial e em `problemas/` |

Páginas editadas à mão não são sobrescritas pelo gerador (controle em `tools/site/gerado.json`). Para regenerar tudo: `python tools/site/gerar.py --forcar`.

## Firebase

Os sites usam o Firestore do projeto `high-os` (configuração em `assets/js/config.js`), na área `ti/base/...`: pedidos do site (leads), métricas com consentimento, acompanhamento de OS, vagas da Black Friday, consórcio e sacolas. As regras estão em `firebase/regras-ti.rules`.

A separação para um projeto Firebase só da Ítalo InfoTec e da Karen está descrita em `MIGRAR-FIREBASE.md` no repositório `italo-alves-ti`. Quando ela for feita, troque a configuração em `assets/js/config.js` **aqui e lá** no mesmo dia.

## Ações do GitHub

- **Validar site** (em todo PR): gerador, links, metadados, sitemap, busca, Alvesinho, service worker, App Check, Loja da Karen, regras e sintaxe do JavaScript.
- **Gerar site**: refaz as páginas quando `conteudo/` ou um HTML muda.
- **Avaliações do Discord no site**: todo dia leva as avaliações autorizadas para `conteudo/avaliacoes.json`. Precisa do secret **`FIREBASE_SERVICE_ACCOUNT`** neste repositório (*Settings › Secrets and variables › Actions*), o mesmo conteúdo do secret que existe no `italo-alves-ti`.
- **Testar site publicado**: confere o site no ar (manual).

## Domínio

O arquivo `CNAME` aponta para `italoinfotec.com.br`. O DNS no Registro.br não muda (os registros A e o CNAME de `www` já apontam para o GitHub Pages). Só um repositório pode usar o domínio por vez, então a troca é feita em *Settings › Pages* dos dois repositórios, na ordem do passo a passo do PR.

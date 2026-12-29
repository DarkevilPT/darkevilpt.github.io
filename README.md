# Handhelds dedicados à instalação de LineageOS em aparelhos AYN

Página pessoal estática com o aspeto de um fórum Discourse. Não precisa de compilação nem de dependências: abre o `index.html` no navegador.

| Ficheiro | O que é |
| --- | --- |
| `index.html` | Página inicial (categorias e lista de tópicos) |
| `t/lineageos-ayn/index.html` | O tópico, com a publicação original e 5 respostas |
| `assets/style.css` | Aspeto e cores |
| `assets/app.js` | Tema, gostos, filtros, cronologia, botões |
| `.nojekyll` | Diz ao GitHub Pages para servir os ficheiros tal como estão |

## Editar

**Texto e respostas.** Abre o ficheiro HTML num editor (ou no próprio GitHub, com o ícone do lápis). Cada publicação começa com um comentário `POST #n — utilizador (edita aqui)`; o texto está dentro de `<div class="cooked">`. Para acrescentar uma resposta, copia um bloco inteiro, do comentário até `</article>`, cola-o antes de `<div class="fim">` e muda o `id="post-7"`, o `href="#post-7"`, o número `#7`, o `data-para` do botão «Responder», o avatar, o nome, a data e o texto. Atualiza também o número de respostas na lista do `index.html` e na caixa de resumo da publicação #1, e o `1 / 6` e a data final da cronologia. As datas («há 3 dias») são texto fixo, não se atualizam sozinhas. Os tópicos marcados «exemplo» na página inicial não têm página: para criares uma, copia a pasta `t/lineageos-ayn` e liga o título na respetiva linha `<tr>`.

**Cores e publicação.** As cores estão todas no início de `assets/style.css`, no formato `light-dark(tema claro, tema escuro)`; as cores das categorias são as linhas `.c-handhelds`, `.c-lineage`, etc. Para publicar, cria no GitHub um repositório público chamado exatamente `DarkevilPT.github.io`, carrega para a raiz o conteúdo desta pasta (*Add file → Upload files*, arrastando ficheiros e pastas; confirma que o `.nojekyll` foi, porque alguns exploradores de ficheiros o escondem), e em *Settings → Pages* escolhe *Deploy from a branch*, ramo `main`, pasta `/ (root)`. Passado um ou dois minutos fica em <https://darkevilpt.github.io/>.

## Antes de tornar público

Os utilizadores `marta_s`, `rui.c` e `ines_m`, as respostas, as contagens e a sondagem são inventados. Mantém o aviso «Exemplo» enquanto lá estiverem, ou apaga-os. A informação técnica foi confirmada a 29 de dezembro de 2026 e muda com o tempo.

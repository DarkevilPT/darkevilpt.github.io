# Guia: instalar LineageOS em handhelds AYN

Uma única página, com o aspeto da primeira publicação de um tópico Discourse: <https://darkevilpt.github.io/>

Não há nada para compilar nem instalar. Guardas uma alteração no ramo `main` e, um ou dois minutos depois, o site está atualizado.

| Ficheiro | O que é |
| --- | --- |
| `index.html` | A página inteira: título e texto do guia |
| `assets/style.css` | Cores e aspeto |
| `assets/app.js` | Barra de idiomas, botões «Copiar» e «Copiar ligação» |
| `assets/hero.jpg`, `assets/preparar.jpg` | Imagens do guia |
| `.nojekyll` | Diz ao GitHub Pages para servir os ficheiros tal como estão |

## Editar o texto

**No GitHub (o mais simples):**

1. Entra na tua conta `DarkevilPT` e abre [`index.html`](https://github.com/DarkevilPT/darkevilpt.github.io/blob/main/index.html).
2. Carrega no ícone do lápis (*Edit this file*).
3. Procura `EDITA AQUI`. O guia vai daí até ao comentário `FIM do guia`.
4. *Commit changes…* → confirma no ramo `main`.

**No github.dev (editor completo no navegador):** abre o repositório e carrega na tecla `.`, ou vai a <https://github.dev/DarkevilPT/darkevilpt.github.io>. Edita, e no painel *Source Control* escreve uma mensagem e faz *Commit & Push*.

Só a tua conta (e quem convidares como colaborador) pode gravar no repositório. A ligação «Editar no GitHub» no rodapé é visível para todos, mas os outros só conseguem propor alterações num *fork*, que tu aceitas ou não.

## Idiomas

A barra por cima do título tem 27 bandeiras (países da UE). Cada botão usa o tradutor do Google para mostrar a página nessa língua; o português está sempre escrito no `index.html`. Para mudar as línguas, edita a lista de `<button data-lang="…">` no início do `index.html`.

## Como o guia está organizado

Cada secção começa com um comentário como `<!-- ===== AVISOS ===== -->`. Os comentários não aparecem na página.

| Para fazer | Escreve |
| --- | --- |
| Parágrafo | `<p>Texto</p>` |
| Título de secção | `<h2>🎯 Título</h2>` |
| Subtítulo | `<h3>Subtítulo</h3>` |
| Negrito / itálico | `<strong>…</strong>` / `<em>…</em>` |
| Ligação | `<a href="https://…">texto</a>` |
| Lista numerada / com pontos | `<ol><li>…</li></ol>` / `<ul><li>…</li></ul>` |
| Comando | `<pre><code>adb devices</code></pre>` |
| Imagem | `<img src="assets/foto.jpg" alt="descrição">` |
| Citação / aviso amarelo | `<blockquote>…</blockquote>` / `<blockquote class="aviso">…</blockquote>` |
| Caixa que abre e fecha | `<details><summary>Pergunta</summary><p>Resposta</p></details>` |
| Etiqueta «verificar» | `<span class="verificar">verificar</span>` |

**Consolas:** as fichas em `<p class="chips">` levam à página de cada aparelho no wiki do LineageOS. Para generalizar, substitui o nome por «consola AYN».

**Acrescentar uma secção:** escolhe o sítio entre duas secções e cola:

```html
<!-- ================= NOVA SECÇÃO ================= -->
<h2>🆕 Título</h2>
<p>Texto.</p>
```

**Comandos:** o que está dentro de `<pre><code>` aparece exatamente como o escreves, por isso não indentes as linhas seguintes. Os sinais `<` e `>` escrevem-se `&lt;` e `&gt;`.

**Data:** está no cabeçalho da publicação e na cronologia (procura `29 dez 2026`), e a frase «Confirmado a…» está na introdução.

**A tua fotografia no avatar:** troca `<div class="avatar" aria-hidden="true">D</div>` por `<img class="avatar" src="https://avatars.githubusercontent.com/u/3583885?v=4" alt="">`.

## Mudar as cores

Abre `assets/style.css`. As cores estão todas no início, com um comentário em cada uma. Por exemplo, `--ligacao` é a cor das ligações e `--fundo` a do fundo da página.

## Ver antes de publicar

Descarrega a pasta e abre o `index.html` no navegador.

## Antes de divulgar

Procura na página as etiquetas **VERIFICAR**: são pontos que não foi possível confirmar, incluindo o facto de os passos ainda não terem sido testados num aparelho. As versões do LineageOS mudam; confirma no wiki antes de atualizar a data.

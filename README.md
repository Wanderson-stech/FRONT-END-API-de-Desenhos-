# Rick and Morty — Cards Dinâmicos (HTML/CSS/JS)

Projeto acadêmico: consumo da Rick and Morty API com `fetch` e renderização dinâmica de cards no DOM.

## Como rodar localmente
1. Baixe os arquivos (`index.html`, `style.css`, `script.js`) da pasta raiz.
2. Abra `index.html` em qualquer navegador moderno.

## Publicando no GitHub Pages
1. Crie um repositório novo e faça upload dos 3 arquivos.
2. Vá em **Settings → Pages → Branch: main → /(root)** → **Save**.
3. Aguarde ~1 minuto. O GitHub Pages fornecerá uma URL pública do seu site.

## Estrutura
- **index.html**: marcação base (sem cards estáticos).
- **style.css**: grid responsivo e estilos dos cards.
- **script.js**: `fetch` na API, busca por nome e paginação, criação de elementos (`createElement`) e inserção com `appendChild`.

## API
- Base: https://rickandmortyapi.com/api
- Personagens: `/character?page=1`
- Busca por nome: `/character?name=rick`

## Licença
Uso acadêmico.

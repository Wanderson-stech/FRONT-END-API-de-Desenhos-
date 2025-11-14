const cards = document.getElementById('cards');
const feedback = document.getElementById('feedback');
const btnMore = document.getElementById('load-more');
const form = document.getElementById('search-form');
const input = document.getElementById('search-input');

let page = 1;
let query = '';
let loading = false;
let hasNext = true;

function statusClass(status) {
  const s = (status || 'unknown').toLowerCase();
  if (s === 'alive') return 'alive';
  if (s === 'dead') return 'dead';
  return 'unknown';
}

function renderCard(person) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.className = 'thumb';
  img.src = person.image;
  img.alt = person.name;

  const content = document.createElement('div');
  content.className = 'content';

  const h3 = document.createElement('h3');
  h3.className = 'title';
  h3.textContent = person.name;

  const meta = document.createElement('div');
  meta.className = 'meta';

  const badgeStatus = document.createElement('span');
  badgeStatus.className = 'badge';
  const dot = document.createElement('span');
  dot.className = 'dot ' + statusClass(person.status);
  const label = document.createElement('span');
  label.textContent = person.status || 'Unknown';
  badgeStatus.appendChild(dot);
  badgeStatus.appendChild(label);

  const badgeSpecies = document.createElement('span');
  badgeSpecies.className = 'badge';
  badgeSpecies.textContent = person.species || '—';

  meta.appendChild(badgeStatus);
  meta.appendChild(badgeSpecies);

  content.appendChild(h3);
  content.appendChild(meta);

  card.appendChild(img);
  card.appendChild(content);

  cards.appendChild(card);
}

async function fetchCharacters({ reset = false } = {}) {
  if (loading || !hasNext) return;
  loading = true;
  feedback.textContent = 'Carregando...';
  btnMore.disabled = true;

  try {
    const base = 'https://rickandmortyapi.com/api/character';
    const url = new URL(base);
    url.searchParams.set('page', String(page));
    if (query) url.searchParams.set('name', query);

    const res = await fetch(url.toString());
    if (!res.ok) {
      // Se a busca não encontra nada, a API responde 404
      if (res.status === 404) {
        if (reset) {
          cards.innerHTML = '';
        }
        feedback.textContent = 'Nada encontrado para o termo digitado.';
        hasNext = false;
        loading = false;
        return;
      }
      throw new Error('Erro na requisição: ' + res.status);
    }

    const data = await res.json();
    if (reset) cards.innerHTML = '';

    data.results.forEach(renderCard);

    // paginação
    hasNext = Boolean(data.info.next);
    if (hasNext) {
      page += 1;
      btnMore.disabled = false;
      feedback.textContent = '';
    } else {
      btnMore.disabled = true;
      feedback.textContent = 'Fim dos resultados.';
    }
  } catch (err) {
    console.error(err);
    feedback.textContent = 'Erro ao carregar dados. Tente novamente.';
  } finally {
    loading = false;
  }
}

btnMore.addEventListener('click', () => {
  fetchCharacters();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  query = input.value.trim();
  page = 1;
  hasNext = true;
  fetchCharacters({ reset: true });
});

// Inicial
fetchCharacters();

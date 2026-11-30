const jokeEl = document.querySelector('#joke');
const punchlineEl = document.querySelector('#punchline');
const categoryEl = document.querySelector('#joke-category');
const statusEl = document.querySelector('#status');
const button = document.querySelector('#new-joke');
const panel = document.querySelector('.joke-panel');

const fallbackJokes = [
  { setup: 'Why did the scarecrow win an award?', punchline: 'Because he was outstanding in his field.', category: 'PUNS' },
  { setup: 'Why don’t scientists trust atoms?', punchline: 'Because they make up everything.', category: 'SCIENCE' },
  { setup: 'What do you call a bear with no teeth?', punchline: 'A gummy bear!', category: 'ANIMALS' },
  { setup: 'Why did the bicycle fall over?', punchline: 'It was two tired.', category: 'PUNS' },
  { setup: 'What did one ocean say to the other ocean?', punchline: 'Nothing, they just waved.', category: 'NATURE' }
];
let lastFallback = 0;

function showJoke(setup, punchline, category) {
  jokeEl.textContent = setup;
  punchlineEl.textContent = punchline;
  categoryEl.textContent = `${category} LAUGH`;
}

async function getJoke() {
  button.disabled = true;
  panel.setAttribute('aria-busy', 'true');
  statusEl.textContent = 'Finding a fresh reason to smile…';

  try {
    const response = await fetch('https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart', {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error(`Joke service returned ${response.status}`);
    const data = await response.json();
    if (data.error || !data.setup || !data.delivery) throw new Error('No joke in response');
    showJoke(data.setup, data.delivery, data.category || 'RANDOM');
    statusEl.textContent = 'A fresh laugh, fetched just for you.';
  } catch (error) {
    const joke = fallbackJokes[lastFallback % fallbackJokes.length];
    lastFallback++;
    showJoke(joke.setup, joke.punchline, joke.category);
    statusEl.textContent = 'Showing a local favorite — the joke service is taking a breather.';
  } finally {
    button.disabled = false;
    panel.setAttribute('aria-busy', 'false');
  }
}

button.addEventListener('click', getJoke);
document.querySelector('#year').textContent = new Date().getFullYear();

import JSONFormatter from 'json-formatter-js';
import TwinoidGoals from '../src/TwinoidGoals';
import './demo.css';

const game = document.querySelector<HTMLSelectElement>('#game')!;
const search = document.querySelector<HTMLInputElement>('#search')!;
const count = document.querySelector<HTMLElement>('#result-count')!;
const viewer = document.querySelector<HTMLElement>('#goals')!;

for (const [id, { goals }] of Object.entries(TwinoidGoals)) {
  game.add(new Option(`${id} (${Object.keys(goals).length})`, id));
}

function renderGoals() {
  const { value } = game;
  const { [value as keyof typeof TwinoidGoals]: { goals } } = TwinoidGoals;
  const query = search.value.trim().toLowerCase();
  const matches = Object.entries(goals).filter(([id, { name }]) => (
    id.toLowerCase().includes(query) || Object.values(name).some((label) => label.toLowerCase().includes(query))
  ));

  count.textContent = `${matches.length} of ${Object.keys(goals).length} goals`;
  if (!matches.length) {
    viewer.textContent = 'No goals match your search.';
    return;
  }
  const formatter = new JSONFormatter(Object.fromEntries(matches), 1, { theme: 'dark' });
  viewer.replaceChildren(formatter.render());
}

game.addEventListener('change', () => {
  search.value = '';
  renderGoals();
});
search.addEventListener('input', renderGoals);
renderGoals();

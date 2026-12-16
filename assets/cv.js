const entries = [...document.querySelectorAll('#history details')];
const toggle = document.querySelector('#toggle-all');

function updateLabel() {
  toggle.textContent = entries.every(entry => entry.open) ? 'Collapse all' : 'Expand all';
}

toggle.hidden = false;
toggle.addEventListener('click', () => {
  const expand = entries.some(entry => !entry.open);
  entries.forEach(entry => { entry.open = expand; });
  updateLabel();
});
entries.forEach(entry => entry.addEventListener('toggle', updateLabel));
updateLabel();

let previous;
window.addEventListener('beforeprint', () => {
  previous ??= entries.map(entry => entry.open);
  entries.forEach(entry => { entry.open = true; });
});
window.addEventListener('afterprint', () => {
  previous?.forEach((open, i) => { entries[i].open = open; });
  previous = undefined;
});

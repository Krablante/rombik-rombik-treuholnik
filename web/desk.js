import { run as draw } from './rombik.js';
import { run as calculate } from './absdemo.js';
import sources from './sources.js';

const programs = {
  rombik: { run: draw, title: 'Графический экран', mode: 'BGI', format: '320×200' },
  absdemo: { run: calculate, title: 'Текстовый экран', mode: 'CRT', format: 'LongInt' },
};

const byId = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll('[role="tab"]')];
const windowFrame = document.querySelector('.window');
const sourceView = byId('source');
const editorView = sourceView.parentElement;
const status = byId('screen-status');
const screenToggle = byId('toggle-screen');
const screenKey = byId('screen-key');
const input = byId('number');
let current;

function renderSource(text) {
  const lines = text.trimEnd().split('\n');
  const tokens = /\b(?:program|uses|procedure|begin|end|var|if|then|Integer|LongInt|NativeInt)\b|\b\d+\b/g;
  const fragment = document.createDocumentFragment();
  for (const [index, line] of lines.entries()) {
    const row = document.createElement('span');
    row.className = 'source-line';
    row.dataset.line = index + 1;
    let offset = 0;
    for (const match of line.matchAll(tokens)) {
      row.append(line.slice(offset, match.index));
      const token = document.createElement('span');
      token.className = /^\d/.test(match[0]) ? 'literal' : 'keyword';
      token.textContent = match[0];
      row.append(token);
      offset = match.index + match[0].length;
    }
    row.append(`${line.slice(offset)}\n`);
    fragment.append(row);
  }
  sourceView.replaceChildren(fragment);
  byId('line-count').textContent = `Строк: ${lines.length}`;
  editorView.scrollTo(0, 0);
}

function run() {
  try {
    programs[current].run();
    const invalid = current === 'absdemo' && input.hasAttribute('aria-invalid');
    status.dataset.state = invalid ? 'error' : 'ready';
    status.textContent = invalid ? 'Ошибка ввода' : 'Выполнено';
  } catch (error) {
    console.error(error);
    status.dataset.state = 'error';
    status.textContent = 'Ошибка запуска';
  }
}

function select(tab) {
  const name = tab.dataset.program;
  if (name === current) return;
  current = name;

  for (const item of tabs) {
    item.setAttribute('aria-selected', item === tab);
    item.tabIndex = item === tab ? 0 : -1;
  }
  byId('program-panel').setAttribute('aria-labelledby', tab.id);
  byId('filename').textContent = `${name.toUpperCase()}.PAS`;
  byId('download').href = `pascal/${name}.pas`;
  renderSource(sources[name]);

  const isGraphics = name === 'rombik';
  byId('graphics').hidden = !isGraphics;
  byId('console').hidden = isGraphics;
  byId('screen-title').textContent = programs[name].title;
  byId('screen-mode').textContent = programs[name].mode;
  byId('screen-format').textContent = programs[name].format;
  run();
}

function toggleScreen() {
  const expanded = windowFrame.classList.toggle('screen-only');
  screenToggle.setAttribute('aria-pressed', expanded);
  screenKey.setAttribute('aria-pressed', expanded);
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (event) => {
    const destinations = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 };
    const destination = destinations[event.key];
    if (destination === undefined) return;
    event.preventDefault();
    const next = tabs[(destination + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
}

byId('run').addEventListener('click', run);
byId('run-key').addEventListener('click', run);
screenToggle.addEventListener('click', toggleScreen);
screenKey.addEventListener('click', toggleScreen);
byId('abs-form').addEventListener('submit', (event) => {
  event.preventDefault();
  run();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'F9' && event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    if (!event.repeat) run();
  }
  if (event.key === 'F5' && event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    if (!event.repeat) toggleScreen();
  }
});

select(tabs[0]);

const KEY = 'studymate-tasks';
const $ = id => document.getElementById(id);

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(data) ? data : [];
  } catch { return []; }
}

let tasks = load();

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
  render();
}

function render() {
  $('list').replaceChildren();
  tasks.sort((a, b) => a.due.localeCompare(b.due));
  tasks.forEach(task => {
    const li = document.createElement('li');
    if (task.done) li.className = 'done';

    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.onchange = () => { task.done = box.checked; save(); };

    const text = document.createElement('span');
    // textContent, not innerHTML: user input is never run as code (XSS protection)
    text.textContent = `${task.title} (due ${task.due})`;

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.onclick = () => { tasks = tasks.filter(t => t !== task); save(); };

    li.append(box, text, del);
    $('list').append(li);
  });
  $('count').textContent = `${tasks.filter(t => !t.done).length} task(s) left`;
}

$('form').onsubmit = e => {
  e.preventDefault();
  const title = $('title').value.trim();
  if (!title) return;
  tasks.push({ title, due: $('due').value, done: false });
  e.target.reset();
  save();
};

render();

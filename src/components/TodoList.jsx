import { useEffect, useState } from 'react';

// Saved in the browser's localStorage - no API needed
export default function TodoList() {
  const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem('todos') || '[]'));
  const [text, setText] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText('');
  };

  const toggle = (id) => setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));

  return (
    <section>
      <h2>To-Do List</h2>
      <form onSubmit={add} className="row">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="What needs doing?" />
        <button type="submit">Add</button>
      </form>
      {todos.length === 0 && <p className="muted">Nothing yet — add a task above.</p>}
      <ul className="list">
        {todos.map((t) => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              {t.text}
            </label>
            <button className="link" onClick={() => remove(t.id)}>✕</button>
          </li>
        ))}
      </ul>
      {todos.length > 0 && (
        <p className="muted">
          {todos.filter((t) => !t.done).length} of {todos.length} remaining
        </p>
      )}
    </section>
  );
}

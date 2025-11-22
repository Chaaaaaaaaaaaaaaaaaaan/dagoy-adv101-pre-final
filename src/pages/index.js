import { useState, useEffect } from 'react';
import { Trash2, Edit3, Check, X, Plus } from 'lucide-react';

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [tab, setTab] = useState('todo');
  const [search, setSearch] = useState('');

  // Load todos from localStorage when page loads
  useEffect(() => {
    const saved = localStorage.getItem('my-todos');
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  // Save todos every time they change
  useEffect(() => {
    localStorage.setItem('my-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      completed: false
    };
    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = () => {
    if (editText.trim() && editingId !== null) {
      setTodos(todos.map(t => t.id === editingId ? { ...t, text: editText.trim() } : t));
    }
    setEditingId(null);
    setEditText('');
  };

  const filtered = todos
    .filter(todo => tab === 'todo' ? !todo.completed : todo.completed)
    .filter(todo => todo.text.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white text-center">
            <h1 className="text-4xl font-bold">My Todo App</h1>
            <p className="mt-2 opacity-90">  Always remember your task</p>
          </div>

          <div className="p-8 space-y-6">
            {/* Add new todo */}
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTodo()}
                placeholder="Add a new task..."
                className="flex-1 px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 text-lg"
              />
              <button
                onClick={addTodo}
                className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 flex items-center gap-2 font-semibold"
              >
                <Plus size={24} /> Add
              </button>
            </div>

            {/* Search */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300"
            />

            {/* Tabs */}
            <div className="flex border-b-2 border-gray-200">
              <button
                onClick={() => setTab('todo')}
                className={`px-10 py-4 font-bold text-lg ${tab === 'todo' ? 'text-blue-600 border-b-4 border-blue-600' : 'text-gray-500'}`}
              >
                To Do ({todos.filter(t => !t.completed).length})
              </button>
              <button
                onClick={() => setTab('completed')}
                className={`px-10 py-4 font-bold text-lg ${tab === 'completed' ? 'text-blue-600 border-b-4 border-blue-600' : 'text-gray-500'}`}
              >
                Completed ({todos.filter(t => t.completed).length})
              </button>
            </div>

            {/* Todo List */}
            <div className="space-y-4">
              {filtered.length === 0 ? (
                <p className="text-center text-gray-500 py-10 text-xl">
                  {search ? 'No tasks found' : 'No tasks yet! Add one above'}
                </p>
              ) : (
                filtered.map(todo => (
                  <div
                    key={todo.id}
                    className={`flex items-center gap-4 p-5 rounded-xl border-2 transition-all ${todo.completed ? 'bg-gray-100 border-gray-300' : 'bg-white border-gray-400 shadow-md'}`}
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-6 h-6 text-blue-600 rounded"
                    />

                    {editingId === todo.id ? (
                      <input
                        type="text"
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && saveEdit()}
                        className="flex-1 px-4 py-2 border-2 border-blue-500 rounded-lg text-lg"
                        autoFocus
                      />
                    ) : (
                      <span className={`flex-1 text-xl ${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
                        {todo.text}
                      </span>
                    )}

                    <div className="flex gap-3">
                      {editingId === todo.id ? (
                        <>
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800">
                            <Check size={28} />
                          </button>
                          <button onClick={() => setEditingId(null)} className="text-red-600 hover:text-red-800">
                            <X size={28} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(todo.id, todo.text)} className="text-blue-600 hover:text-blue-800">
                            <Edit3 size={24} />
                          </button>
                          <button onClick={() => deleteTodo(todo.id)} className="text-red-600 hover:text-red-800">
                            <Trash2 size={24} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
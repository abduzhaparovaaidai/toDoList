import { useState } from 'react'
import TodoItem from './components/TodoItem.jsx'
import './App.css'

// Начальный список задач — просто пример, чтобы список не был пустым
// при первом запуске приложения.
const initialTodos = [
  { id: 1, text: 'Изучить компоненты React', completed: true },
  { id: 2, text: 'Разобраться, что такое useState', completed: true },
  { id: 3, text: 'Сделать свой To Do List', completed: false },
]

function App() {
  // todos — состояние (state), то есть данные, которые могут меняться
  // и при изменении которых React заново отрисует интерфейс.
  const [todos, setTodos] = useState(initialTodos)

  // inputValue — состояние текстового поля ввода.
  // Такой input называют "управляемым" (controlled input),
  // потому что React полностью управляет его значением через value + onChange.
  const [inputValue, setInputValue] = useState('')

  // Добавление новой задачи
  function handleAddTodo(event) {
    // preventDefault нужен, чтобы страница не перезагружалась при отправке формы
    event.preventDefault()

    const text = inputValue.trim()
    if (text === '') {
      return // ничего не делаем, если поле пустое
    }

    const newTodo = {
      id: Date.now(), // простой способ получить "уникальный" id
      text,
      completed: false,
    }

    // Важно: мы не изменяем старый массив todos напрямую (например, через push),
    // а создаём НОВЫЙ массив с помощью спред-оператора (...todos).
    // React должен получать новый массив/объект, чтобы понять, что нужно обновить экран.
    setTodos([...todos, newTodo])

    setInputValue('') // очищаем поле ввода после добавления
  }

  // Переключение статуса "выполнено / не выполнено"
  function handleToggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  // Удаление задачи
  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const activeCount = todos.length - completedCount

  return (
    <div className="app">
      <div className="todo-card">
        <h1 className="todo-card__title">
          <span className="todo-card__title-icon">✅</span> To Do List
        </h1>

        <form className="todo-form" onSubmit={handleAddTodo}>
          <input
            type="text"
            className="todo-form__input"
            placeholder="Что нужно сделать?"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
          <button type="submit" className="todo-form__button">
            +
          </button>
        </form>

        {todos.length === 0 ? (
          <p className="todo-empty">
            <span className="todo-empty__icon">🌤️</span>
            Задач пока нет — добавьте первую!
          </p>
        ) : (
          <ul className="todo-list">
            {/* key нужен React, чтобы отличать элементы списка друг от друга
                и правильно обновлять их при изменениях. key должен быть
                уникальным для каждого элемента (используем todo.id, а не index). */}
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <p className="todo-summary">
            Выполнено <strong>{completedCount}</strong> из{' '}
            <strong>{todos.length}</strong> · осталось{' '}
            <strong>{activeCount}</strong>
          </p>
        )}
      </div>
    </div>
  )
}

export default App

import { useState, useReducer } from 'react';

// ====================== QUIZ FUNCTION ======================
async function submitForm(answer) {
  await new Promise(resolve => setTimeout(resolve, 500));
  if (answer.toLowerCase().trim() === 'lima') {
    return true;
  } else {
    throw new Error('Good guess, but a wrong city. Try again!');
  }
}

// ====================== TASK MANAGEMENT ======================
let nextId = 3;
const initialTasks = [
  { id: 0, text: 'Visit Kafka Museum', done: true },
  { id: 1, text: 'Watch a puppet show', done: false },
  { id: 2, text: 'Lennon Wall pic', done: false }
];

function tasksReducer(tasks, action) {
  switch (action.type) {
    case 'added': {
      return [...tasks, { id: action.id, text: action.text, done: false }];
    }
    case 'changed': {
      return tasks.map(t => (t.id === action.task.id ? action.task : t));
    }
    case 'deleted': {
      return tasks.filter(t => t.id !== action.id);
    }
    default: {
      throw Error('Unknown action: ' + action.type);
    }
  }
}

// ====================== MAIN APP ======================
export default function App() {
  // Quiz
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState(null);
  const [status, setStatus] = useState('typing');

  // Form
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const fullName = firstName + ' ' + lastName;

  // Accordion
  const [activeIndex, setActiveIndex] = useState(0);

  // Chat
  const contacts = [
    { name: 'Taylor', email: 'taylor@mail.com' },
    { name: 'Alice', email: 'alice@mail.com' },
    { name: 'Bob', email: 'bob@mail.com' }
  ];
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [chatText, setChatText] = useState('');

  // Task management (useReducer)
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  // ---------------- QUIZ HANDLERS ----------------
  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    setError(null);
    try {
      await submitForm(answer);
      setStatus('success');
    } catch (err) {
      setStatus('typing');
      setError(err);
    }
  }

  function handleTextareaChange(e) {
    setAnswer(e.target.value);
  }

  // ---------------- TASK HANDLERS ----------------
  function handleAddTask(text) {
    dispatch({ type: 'added', id: nextId++, text });
  }
  function handleChangeTask(task) {
    dispatch({ type: 'changed', task });
  }
  function handleDeleteTask(taskId) {
    dispatch({ type: 'deleted', id: taskId });
  }

  // ---------------- CHAT HANDLER ----------------
  function handleSendMessage() {
    alert(`Message sent to ${selectedContact.name}: ${chatText}`);
    setChatText('');
  }

  // ---------------- QUIZ SUCCESS ----------------
  if (status === 'success') {
    return <h1>✅ That's right! It’s Lima, Peru!</h1>;
  }

  // ---------------- MAIN RENDER ----------------
  return (
    <div style={{ padding: '1.5rem', fontFamily: 'Arial, sans-serif' }}>
      
      {/* QUIZ SECTION */}
      <h2>City Quiz</h2>
      <p>In which city is there a billboard that turns air into drinkable water?</p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={answer}
          onChange={handleTextareaChange}
          disabled={status === 'submitting'}
        />
        <br />
        <button disabled={answer.length === 0 || status === 'submitting'}>
          Submit
        </button>
        {error && <p style={{ color: 'red' }}>{error.message}</p>}
      </form>

      <hr style={{ margin: '2rem 0' }} />

      {/* FORM SECTION */}
      <h2>Let’s Check You In</h2>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <label>
          First name:{' '}
          <input value={firstName} onChange={e => setFirstName(e.target.value)} />
        </label>
        <label>
          Last name:{' '}
          <input value={lastName} onChange={e => setLastName(e.target.value)} />
        </label>
      </div>
      <p>
        Your ticket will be issued to: <b>{fullName}</b>
      </p>

      <hr style={{ margin: '2rem 0' }} />

      {/* ACCORDION SECTION */}
      <h2>Almaty, Kazakhstan</h2>
      <Panel
        title="About"
        isActive={activeIndex === 0}
        onShow={() => setActiveIndex(0)}
      >
        With a population of about 2 million, Almaty is Kazakhstan's largest city.
        From 1929 to 1997, it was its capital city.
      </Panel>
      <Panel
        title="Etymology"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        The name comes from <span lang="kk-KZ">алма</span>, the Kazakh word for
        "apple" and is often translated as "full of apples". The region
        surrounding Almaty is thought to be the ancestral home of the apple!
      </Panel>

      <hr style={{ margin: '2rem 0' }} />

      {/* CONTACT LIST & CHAT SECTION */}
      <h2>Chat with a Contact</h2>
      <div style={{ display: 'flex', gap: '2rem', marginBottom: '1rem' }}>
        {/* CONTACT LIST */}
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {contacts.map(contact => (
            <li key={contact.email}>
              <button
                style={{
                  backgroundColor:
                    selectedContact.email === contact.email ? '#4caf50' : '#eee',
                  color: selectedContact.email === contact.email ? '#fff' : '#000',
                  padding: '0.5rem 1rem',
                  border: 'none',
                  cursor: 'pointer',
                  marginBottom: '0.5rem'
                }}
                onClick={() => setSelectedContact(contact)}
              >
                {contact.name}
              </button>
            </li>
          ))}
        </ul>

        {/* CHAT BOX */}
        <div>
          <textarea
            value={chatText}
            placeholder={'Chat to ' + selectedContact.name}
            onChange={e => setChatText(e.target.value)}
            style={{ width: '300px', height: '100px' }}
          />
          <br />
          <button onClick={handleSendMessage} style={{ marginTop: '0.5rem' }}>
            Send to {selectedContact.email}
          </button>
        </div>
      </div>

      <hr style={{ margin: '2rem 0' }} />

      {/* TASK MANAGEMENT SECTION */}
      <h2>🗒️ Prague Itinerary</h2>
      <AddTask onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onChangeTask={handleChangeTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  );
}

// ---------------- PANEL COMPONENT ----------------
function Panel({ title, children, isActive, onShow }) {
  return (
    <section style={{ marginBottom: '1rem' }}>
      <h3>{title}</h3>
      {isActive ? <p>{children}</p> : <button onClick={onShow}>Show</button>}
    </section>
  );
}

// ---------------- ADD TASK COMPONENT ----------------
function AddTask({ onAddTask }) {
  const [text, setText] = useState('');
  return (
    <div style={{ marginBottom: '1rem' }}>
      <input
        placeholder="Add a task..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button
        onClick={() => {
          onAddTask(text);
          setText('');
        }}
        disabled={!text.trim()}
        style={{ marginLeft: '0.5rem' }}
      >
        Add
      </button>
    </div>
  );
}

// ---------------- TASK LIST COMPONENT ----------------
function TaskList({ tasks, onChangeTask, onDeleteTask }) {
  return (
    <ul style={{ padding: 0, listStyle: 'none' }}>
      {tasks.map(task => (
        <li key={task.id} style={{ marginBottom: '0.5rem' }}>
          <Task
            task={task}
            onChange={onChangeTask}
            onDelete={onDeleteTask}
          />
        </li>
      ))}
    </ul>
  );
}

function Task({ task, onChange, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  let taskContent;
  if (isEditing) {
    taskContent = (
      <>
        <input
          value={task.text}
          onChange={e => onChange({ ...task, text: e.target.value })}
        />
        <button onClick={() => setIsEditing(false)}>Save</button>
      </>
    );
  } else {
    taskContent = (
      <>
        <span>{task.text}</span>
        <button onClick={() => setIsEditing(true)}>Edit</button>
      </>
    );
  }

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={task.done}
          onChange={e => onChange({ ...task, done: e.target.checked })}
        />
        {taskContent}
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </label>
    </div>
  );
}

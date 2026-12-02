import React, { useState, useEffect, useMemo } from 'react';
import {
  CalendarDays,
  CheckSquare,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const STORAGE_KEY = 'handbook_student_tasks_v1';

const CATEGORIES = [
  'Daily To-Do',
  'Weekly Goals',
  'Monthly Goals',
  'Interview Schedule',
  'Coding Practice',
  'Project Deadlines',
  'Certification Deadlines',
];

const PRIORITY_COLORS = {
  High: { bg: 'rgba(158, 71, 53, 0.14)', color: '#8A3828' },
  Medium: { bg: 'rgba(182, 155, 118, 0.22)', color: '#45392F' },
  Low: { bg: 'rgba(88, 122, 74, 0.16)', color: '#3F5D34' },
};

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultTasks() {
  const today = new Date();
  const plusDays = (n) => {
    const d = new Date(today);
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  return [
    {
      id: 1,
      title: 'Solve 2 LeetCode Array / HashMap problems',
      category: 'Coding Practice',
      priority: 'High',
      dueDate: plusDays(0),
      completed: false,
    },
    {
      id: 2,
      title: 'Revise OOP, DBMS Normalization & SQL Joins',
      category: 'Interview Schedule',
      priority: 'High',
      dueDate: plusDays(2),
      completed: false,
    },
    {
      id: 3,
      title: 'Update Resume & GitHub README for major project',
      category: 'Project Deadlines',
      priority: 'Medium',
      dueDate: plusDays(4),
      completed: false,
    },
    {
      id: 4,
      title: 'Complete AWS Cloud Practitioner practice module',
      category: 'Certification Deadlines',
      priority: 'Medium',
      dueDate: plusDays(7),
      completed: false,
    },
  ];
}

export default function TodoCalendarPage() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultTasks();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : getDefaultTasks();
    } catch {
      return getDefaultTasks();
    }
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Daily To-Do');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState(todayISO());
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({ title: '', category: 'Daily To-Do', priority: 'Medium', dueDate: '' });

  // Calendar Month State
  const [calCursor, setCalCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedCalDate, setSelectedCalDate] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      {
        id: Date.now(),
        title: trimmed,
        category,
        priority,
        dueDate: dueDate || todayISO(),
        completed: false,
      },
      ...prev,
    ]);
    setTitle('');
  };

  const toggleComplete = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditDraft({
      title: task.title,
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate,
    });
  };

  const saveEdit = (id) => {
    if (!editDraft.title.trim()) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...editDraft, title: editDraft.title.trim() } : t))
    );
    setEditingId(null);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (activeCategory !== 'All' && t.category !== activeCategory) return false;
      if (selectedCalDate && t.dueDate !== selectedCalDate) return false;
      return true;
    });
  }, [tasks, activeCategory, selectedCalDate]);

  const upcomingTasks = useMemo(() => {
    const today = todayISO();
    return tasks
      .filter((t) => !t.completed && t.dueDate >= today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 5);
  }, [tasks]);

  // Calendar grid generation
  const year = calCursor.getFullYear();
  const month = calCursor.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = calCursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach((t) => {
      if (!t.dueDate) return;
      map[t.dueDate] = (map[t.dueDate] || 0) + 1;
    });
    return map;
  }, [tasks]);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <header className="chapter-header">
        <div className="chapter-kicker">Chapter 17 · Student Productivity</div>
        <h1 className="chapter-title">To-Do List and Calendar</h1>
        <p className="chapter-subtitle">
          Organize your daily study tasks, weekly/monthly goals, interview schedule, coding streaks,
          project milestones, and certification deadlines—saved automatically in local storage.
        </p>
      </header>

      {/* Add Task Form */}
      <section className="section-block">
        <div className="handbook-card tinted">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 className="card-title" style={{ marginBottom: 0 }}>Add New Task / Goal</h2>
            <span className="tag accent">
              {completedCount} / {tasks.length} Completed
            </span>
          </div>

          <form onSubmit={handleAddTask} style={{ display: 'grid', gap: '0.65rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.6rem' }}>
              <input
                type="text"
                className="input"
                placeholder="e.g., Implement Binary Search trees in Java..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
              <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <select className="select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="High">High Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="Low">Low Priority</option>
              </select>
              <input
                type="date"
                className="input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
            <div>
              <button type="submit" className="btn btn-primary">
                <Plus size={15} />
                <span>Add Task</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="pill-tabs" style={{ marginBottom: '1.25rem' }}>
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`pill-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Split: Tasks List + Calendar & Upcoming */}
      <div className="card-grid-2" style={{ alignItems: 'start' }}>
        {/* Task List */}
        <section className="section-block" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h2 className="section-heading" style={{ marginBottom: 0, borderBottom: 'none', paddingBottom: 0 }}>
              <CheckSquare size={20} color="#B69B76" />
              <span>Tasks ({filteredTasks.length})</span>
            </h2>
            {selectedCalDate && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setSelectedCalDate(null)}
              >
                Clear Date Filter ({selectedCalDate})
              </button>
            )}
          </div>

          {filteredTasks.length === 0 ? (
            <div className="callout-box">
              No tasks match the current filter. Add a task above or clear filters.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '0.65rem' }}>
              {filteredTasks.map((task) => {
                const pStyle = PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.Medium;
                const isEditing = editingId === task.id;
                return (
                  <div key={task.id} className="handbook-card" style={{ padding: '0.95rem 1.05rem' }}>
                    {isEditing ? (
                      <div style={{ display: 'grid', gap: '0.5rem' }}>
                        <input
                          className="input"
                          value={editDraft.title}
                          onChange={(e) => setEditDraft((d) => ({ ...d, title: e.target.value }))}
                        />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem' }}>
                          <select
                            className="select"
                            value={editDraft.category}
                            onChange={(e) => setEditDraft((d) => ({ ...d, category: e.target.value }))}
                          >
                            {CATEGORIES.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          <select
                            className="select"
                            value={editDraft.priority}
                            onChange={(e) => setEditDraft((d) => ({ ...d, priority: e.target.value }))}
                          >
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                          </select>
                          <input
                            type="date"
                            className="input"
                            value={editDraft.dueDate}
                            onChange={(e) => setEditDraft((d) => ({ ...d, dueDate: e.target.value }))}
                          />
                        </div>
                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                          <button type="button" className="btn btn-sm btn-primary" onClick={() => saveEdit(task.id)}>
                            <Check size={13} />
                            <span>Save</span>
                          </button>
                          <button type="button" className="btn btn-sm" onClick={() => setEditingId(null)}>
                            <X size={13} />
                            <span>Cancel</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.6rem' }}>
                        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', cursor: 'pointer', flex: 1 }}>
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleComplete(task.id)}
                            style={{ marginTop: '0.25rem', accentColor: '#45392F' }}
                          />
                          <div>
                            <div
                              style={{
                                fontWeight: 600,
                                textDecoration: task.completed ? 'line-through' : 'none',
                                opacity: task.completed ? 0.6 : 1,
                              }}
                            >
                              {task.title}
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem', fontSize: '0.75rem' }}>
                              <span className="tag">{task.category}</span>
                              <span className="tag" style={{ backgroundColor: pStyle.bg, color: pStyle.color }}>
                                {task.priority}
                              </span>
                              <span className="tag">Due: {task.dueDate}</span>
                            </div>
                          </div>
                        </label>

                        <div style={{ display: 'flex', gap: '0.3rem', flexShrink: 0 }}>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => startEdit(task)}
                            aria-label="Edit task"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => deleteTask(task.id)}
                            aria-label="Delete task"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Calendar & Upcoming Column */}
        <section style={{ display: 'grid', gap: '1.15rem' }}>
          {/* Calendar View */}
          <div className="handbook-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
              <h3 className="card-title" style={{ marginBottom: 0, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <CalendarDays size={18} color="#B69B76" />
                <span>{monthLabel}</span>
              </h3>
              <div style={{ display: 'flex', gap: '0.35rem' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setCalCursor(new Date(year, month - 1, 1))}
                  aria-label="Previous month"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setCalCursor(new Date(year, month + 1, 1))}
                  aria-label="Next month"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.3rem', textAlign: 'center', fontSize: '0.74rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: '0.35rem' }}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.3rem' }}>
              {Array.from({ length: firstDayOffset }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const count = tasksByDate[iso] || 0;
                const isSelected = selectedCalDate === iso;
                const isToday = iso === todayISO();
                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedCalDate((prev) => (prev === iso ? null : iso))}
                    style={{
                      padding: '0.45rem 0.2rem',
                      borderRadius: 'var(--radius-sm)',
                      border: isToday ? '1px solid var(--color-accent)' : '1px solid var(--border-subtle)',
                      backgroundColor: isSelected
                        ? 'var(--color-dark-brown)'
                        : count > 0
                        ? 'var(--bg-light-beige)'
                        : 'var(--bg-white)',
                      color: isSelected ? '#FFFFFF' : 'var(--color-text)',
                      fontSize: '0.8rem',
                      fontWeight: isToday || count > 0 ? 700 : 400,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '2px',
                    }}
                  >
                    <span>{day}</span>
                    {count > 0 && (
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          backgroundColor: isSelected ? '#EAE0D0' : '#B69B76',
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <p style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)', margin: '0.65rem 0 0' }}>
              Click any date on the calendar to filter tasks scheduled for that day.
            </p>
          </div>

          {/* Upcoming Tasks */}
          <div className="handbook-card tinted">
            <h3 className="card-title">Upcoming Deadlines</h3>
            {upcomingTasks.length === 0 ? (
              <p style={{ fontSize: '0.86rem', marginBottom: 0, color: 'var(--color-text-muted)' }}>
                All upcoming tasks are completed!
              </p>
            ) : (
              <ul className="handbook-list" style={{ marginBottom: 0, fontSize: '0.87rem' }}>
                {upcomingTasks.map((t) => (
                  <li key={t.id}>
                    <strong>{t.dueDate}:</strong> {t.title} <span style={{ color: 'var(--color-text-muted)' }}>({t.category})</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

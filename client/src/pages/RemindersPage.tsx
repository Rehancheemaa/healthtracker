import React, { useState, useEffect } from 'react';
import styles from './RemindersPage.module.css';

type ReminderType = 'appointment' | 'vaccination' | 'medication' | 'other';

interface Reminder {
  id: number;
  title: string;
  date: string;
  time: string;
  type: ReminderType;
  active: boolean;
  notes?: string;
  childId?: number;
}

const RemindersPage: React.FC = () => {
  // Load reminders from localStorage on initial render
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem('reminders');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        title: 'Monthly Checkup',
        date: '2025-10-15',
        time: '10:00',
        type: 'appointment',
        active: true,
        notes: 'Annual physical examination',
        childId: 1
      },
      {
        id: 2,
        title: 'Vaccination Due',
        date: '2025-11-05',
        time: '14:30',
        type: 'vaccination',
        active: true,
        notes: 'MMR Booster shot',
        childId: 1
      },
      {
        id: 3,
        title: 'Prescription Refill',
        date: '2025-10-20',
        time: '11:00',
        type: 'medication',
        active: false,
        notes: 'Inhaler refill at pharmacy'
      }
    ];
  });

  // Save reminders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders));
  }, [reminders]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
  const [formData, setFormData] = useState<Omit<Reminder, 'id' | 'active'>>({
    title: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:00',
    type: 'appointment',
    notes: '',
    childId: undefined
  });

  const toggleReminder = (id: number) => {
    setReminders(reminders.map(reminder => 
      reminder.id === id ? { ...reminder, active: !reminder.active } : reminder
    ));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingReminder) {
      // Update existing reminder
      setReminders(reminders.map(reminder => 
        reminder.id === editingReminder.id 
          ? { ...formData, id: editingReminder.id, active: editingReminder.active } 
          : reminder
      ));
    } else {
      // Add new reminder
      const newReminder: Reminder = {
        id: Date.now(),
        ...formData,
        active: true
      };
      setReminders([...reminders, newReminder]);
    }
    
    // Reset form and close modal
    setFormData({
      title: '',
      date: new Date().toISOString().split('T')[0],
      time: '12:00',
      type: 'appointment',
      notes: '',
      childId: undefined
    });
    setEditingReminder(null);
    setIsModalOpen(false);
  };

  const handleEdit = (reminder: Reminder) => {
    setEditingReminder(reminder);
    const { id, active, ...rest } = reminder;
    setFormData(rest);
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      setReminders(reminders.filter(reminder => reminder.id !== id));
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12}:${minutes} ${ampm}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Reminders</h1>
        <p className={styles.subtitle}>Manage your family's health reminders and appointments</p>
      </div>

      <div className={styles.content}>
        <div className={styles.remindersGrid}>
          {reminders.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No reminders yet. Add your first reminder to get started!</p>
            </div>
          ) : (
            reminders.map(reminder => (
              <div key={reminder.id} className={`${styles.reminderCard} ${!reminder.active ? styles.inactive : ''}`}>
                <div className={styles.reminderHeader}>
                  <h3>{reminder.title}</h3>
                  <span className={`${styles.reminderType} ${styles[reminder.type]}`}>
                    {reminder.type}
                  </span>
                </div>
                <div className={styles.reminderDetails}>
                  <p>
                    <i className="far fa-calendar"></i> {formatDate(reminder.date)}
                  </p>
                  <p>
                    <i className="far fa-clock"></i> {formatTime(reminder.time)}
                  </p>
                  {reminder.notes && <p className={styles.notes}>{reminder.notes}</p>}
                </div>
                <div className={styles.reminderActions}>
                  <button 
                    onClick={() => toggleReminder(reminder.id)}
                    className={`${styles.toggleBtn} ${reminder.active ? styles.active : ''}`}
                  >
                    {reminder.active ? 'Active' : 'Inactive'}
                  </button>
                  <div>
                    <button 
                      onClick={() => handleEdit(reminder)}
                      className={styles.editBtn}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(reminder.id)}
                      className={styles.deleteBtn}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <button 
          onClick={() => {
            setEditingReminder(null);
            setFormData({
              title: '',
              date: new Date().toISOString().split('T')[0],
              time: '12:00',
              type: 'appointment',
              notes: '',
              childId: undefined
            });
            setIsModalOpen(true);
          }}
          className={styles.addButton}
        >
          + Add Reminder
        </button>
      </div>

      {isModalOpen && (
        <div className={styles.modalOverlay}>
          <div className={styles.modal}>
            <h2>{editingReminder ? 'Edit Reminder' : 'Add New Reminder'}</h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className={styles.selectInput}
                >
                  <option value="appointment">Appointment</option>
                  <option value="vaccination">Vaccination</option>
                  <option value="medication">Medication</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>Notes (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes || ''}
                  onChange={handleInputChange}
                  rows={3}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Child ID (Optional)</label>
                <input
                  type="number"
                  name="childId"
                  value={formData.childId || ''}
                  onChange={handleInputChange}
                  min="1"
                />
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={styles.cancelButton}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.saveButton}>
                  {editingReminder ? 'Update' : 'Save'} Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default RemindersPage;
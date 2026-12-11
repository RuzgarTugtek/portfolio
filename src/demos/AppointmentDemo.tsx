import { useState, type FormEvent } from 'react';
import type { Lang } from '../types/portfolio';

type Booking = { id: string; customer: string; service: string; day: string; time: string; cancelled: boolean };
const storageKey = 'ruzgar-appointment-demo-v1';
const empty = { customer: '', service: '', day: '', time: '' };

function readBookings(): Booking[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function AppointmentDemo({ lang }: { lang: Lang }) {
  const tr = lang === 'tr';
  const [bookings, setBookings] = useState(readBookings);
  const [draft, setDraft] = useState(empty);
  const [editing, setEditing] = useState<string>();
  const [tab, setTab] = useState<'calendar' | 'customers' | 'notifications'>('calendar');
  const [notice, setNotice] = useState('');
  function save(next: Booking[]) {
    setBookings(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); }
    catch { setNotice(tr ? 'Tarayıcı depolaması kullanılamıyor.' : 'Browser storage is unavailable.'); }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const customer = draft.customer.trim();
    const service = draft.service.trim();
    if (!customer || !service) return;
    if (bookings.some(b => !b.cancelled && b.id !== editing && b.day === draft.day && b.time === draft.time)) {
      setNotice(tr ? 'Bu saat dolu.' : 'This time slot is booked.');
      return;
    }
    const booking = { ...draft, customer, service, id: editing ?? crypto.randomUUID(), cancelled: false };
    setNotice(tr ? 'Randevu kaydedildi.' : 'Appointment saved.');
    save(editing ? bookings.map(b => b.id === editing ? booking : b) : [...bookings, booking]);
    setDraft(empty);
    setEditing(undefined);
  }

  const active = bookings.filter(b => !b.cancelled);
  const schedule = [...active].sort((a, b) => (a.day + a.time).localeCompare(b.day + b.time));
  return <section className="appointment-demo">
    <div className="appointment-phone">
      <header><a href="#/" className="underline">{tr ? 'Portföye dön' : 'Back to portfolio'}</a>
        <h1>Takvim Studio</h1>
        <p>{tr ? 'Web tabanlı mobil prototip. Yalnızca örnek bilgiler girin.' : 'Browser-based mobile prototype. Enter sample details only.'}</p>
      </header>
      <nav aria-label={tr ? 'Randevu yönetimi' : 'Appointment management'}>
        {([['calendar', 'Takvim', 'Calendar'], ['customers', 'Müşteriler', 'Customers'], ['notifications', 'Bildirimler', 'Notifications']] as const).map(([key, turkish, english]) =>
          <button key={key} aria-pressed={tab === key} onClick={() => setTab(key)}>{tr ? turkish : english}</button>
        )}
      </nav>
      {tab === 'calendar' && <>
        <form onSubmit={submit}>
          <h2>{editing ? (tr ? 'Randevuyu düzenle' : 'Edit appointment') : (tr ? 'Yeni randevu' : 'New appointment')}</h2>
          <label>{tr ? 'Müşteri' : 'Customer'}<input required maxLength={70} value={draft.customer} onChange={e => setDraft({ ...draft, customer: e.target.value })} /></label>
          <label>{tr ? 'Hizmet' : 'Service'}<input required maxLength={70} value={draft.service} onChange={e => setDraft({ ...draft, service: e.target.value })} /></label>
          <div className="appointment-date">
            <label>{tr ? 'Tarih' : 'Date'}<input required type="date" value={draft.day} onChange={e => setDraft({ ...draft, day: e.target.value })} /></label>
            <label>{tr ? 'Saat' : 'Time'}<input required type="time" value={draft.time} onChange={e => setDraft({ ...draft, time: e.target.value })} /></label>
          </div>
          <button type="submit">{tr ? 'Kaydet' : 'Save'}</button>
        </form>
        <ul>{schedule.map(b => <li key={b.id}><strong>{b.customer}</strong><p>{b.day} · {b.time} · {b.service}</p><button onClick={() => { setDraft(b); setEditing(b.id); }}>{tr ? 'Düzenle' : 'Edit'}</button>{' '}<button onClick={() => {
          setNotice(tr ? 'Randevu iptal edildi.' : 'Appointment cancelled.');
          save(bookings.map(item => item.id === b.id ? { ...item, cancelled: true } : item));
          if (editing === b.id) { setEditing(undefined); setDraft(empty); }
        }}>{tr ? 'İptal et' : 'Cancel'}</button></li>)}</ul>
      </>}
      {tab === 'customers' && <ul>{[...new Set(active.map(b => b.customer))].map(name => <li key={name}>{name} · {active.filter(b => b.customer === name).length}</li>)}</ul>}
      {tab === 'notifications' && <ul>{[...bookings].reverse().map(b => <li key={b.id}>{b.customer} · {b.cancelled ? (tr ? 'İptal edildi' : 'Cancelled') : (tr ? 'Kaydedildi' : 'Booked')}</li>)}</ul>}
      <p role="status">{notice}</p>
    </div>
  </section>;
}

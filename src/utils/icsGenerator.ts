import { DemoReservation } from '../types/portfolio';

export function buildReservationIcs(reservation: DemoReservation): string {
  const cleanDate = reservation.date.replace(/-/g, '');
  const [hourStr, minStr] = reservation.time.split(':');
  const startHour = parseInt(hourStr || '19', 10);
  const startMin = parseInt(minStr || '30', 10);
  const endHour = (startHour + 2) % 24;

  const pad = (n: number) => String(n).padStart(2, '0');
  const dtStart = `${cleanDate}T${pad(startHour)}${pad(startMin)}00`;
  const dtEnd = `${cleanDate}T${pad(endHour)}${pad(startMin)}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//RUZGAR DEV STUDIO//Aurelia & Oak Demo//TR',
    'BEGIN:VEVENT',
    `UID:${reservation.id}@ruzgardevstudio.demo`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:Aurelia & Oak Demo Rezervasyon (${reservation.guests} Kişi)`,
    `DESCRIPTION:PORTFÖY DEMOSU KAYDI - Misafir: ${reservation.name} | Alan: ${reservation.seating} | Gerçek restoran rezervasyonu değildir.`,
    'LOCATION:Aurelia & Oak (Portföy Demo Mekânı)',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

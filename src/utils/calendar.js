/**
 * Khởi tạo và tải file sự kiện .ics chuẩn RFC 5545 cho Apple Calendar (iPhone) & Google Calendar
 */
export function downloadWeddingIcs(eventItem, coupleDisplay) {
  const firstShort = coupleDisplay?.first?.shortName || coupleDisplay?.groom?.shortName || '';
  const secondShort = coupleDisplay?.second?.shortName || coupleDisplay?.bride?.shortName || '';
  const summary = `${eventItem.title} — ${firstShort} & ${secondShort}`;
  const location = `${eventItem.venueName}, ${eventItem.address}`;
  const description = `${eventItem.note}\\n(${eventItem.lunarDate})`;
  const uid = `${eventItem.id}-${eventItem.icsStart}@cinematicwedding.vn`;
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cinematic Luxury Wedding//Save The Date//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Ho_Chi_Minh',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0700',
    'TZOFFSETTO:+0700',
    'TZNAME:ICT',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${eventItem.icsStart}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${eventItem.icsEnd}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT2H',
    'ACTION:DISPLAY',
    `DESCRIPTION:Nhắc lịch: ${escapeIcs(summary)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.setAttribute('download', `lich-cuoi-${eventItem.id}.ics`);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function escapeIcs(val = '') {
  return String(val).replace(/,/g, '\\,').replace(/;/g, '\\;');
}

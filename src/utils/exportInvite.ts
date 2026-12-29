import confetti from 'canvas-confetti';

export const EVENT_TITLE_FULL = 'NEW YEAR GATHERING 2027 — ANAK-ANAK MAS DOR';

export const INVITATION_SHARE_TEXT = [
  "🎉 YOU'RE INVITED TO",
  EVENT_TITLE_FULL,
  '',
  '"New Year, New Memories, Same Crazy Team!"',
  '',
  '🎁 GIFT EXCHANGE',
  '"Bring your wrapped surprise!"',
  'MIN. Rp30K – MAX. Rp50K',
  '',
  '🍱 POTLUCK DINNER',
  '"Good food, great company!"',
  'Food arrangements will be discussed per project.',
  '',
  '🎮 FUN GAMES',
  '"Get ready for laughter and surprises!"',
  '',
  '✨ DRESS CODE: MAROON RETRO',
  '"Bring your retro vibes!"',
  '',
  '📅 FRIDAY, 8 JANUARY 2027',
  '🕕 START AT 6 PM',
  '📍 RELAX ROOM',
  '',
  "LET'S CELEBRATE TOGETHER!",
  '"Good vibes, great food, fun games, and unforgettable memories."',
  'SEE YOU THERE! 🥳',
].join('\n');

export function buildWhatsAppShareUrl(): string {
  return `https://wa.me/?text=${encodeURIComponent(INVITATION_SHARE_TEXT)}`;
}

export async function copyInvitationText(): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(INVITATION_SHARE_TEXT);
      return true;
    } catch {
      // Fallback below
    }
  }
  const textarea = document.createElement('textarea');
  textarea.value = INVITATION_SHARE_TEXT;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(textarea);
  return copied;
}

export function downloadCalendarIcs(): void {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//New Year Gathering 2027//Anak-anak Mas Dor//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:new-year-gathering-2027-anak-anak-mas-dor@local',
    'DTSTAMP:20261228T120000Z',
    'DTSTART:20270108T180000',
    'DTEND:20270108T210000',
    `SUMMARY:${EVENT_TITLE_FULL}`,
    'LOCATION:Relax Room',
    'DESCRIPTION:New Year, New Memories, Same Crazy Team!\\n\\n- Dress Code: MAROON RETRO ("Bring your retro vibes!")\\n- Gift Exchange: Bring your wrapped surprise! (MIN. Rp30K - MAX. Rp50K)\\n- Potluck Dinner: Good food, great company! Food arrangements will be discussed per project.\\n- Fun Games: Get ready for laughter and surprises!',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'New-Year-Gathering-2027-Anak-Anak-Mas-Dor.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const RETRO_COLORS = ['#4A0E1E', '#721B2E', '#D6A954', '#E5A9B0', '#A8CBD8', '#FBF1E0'];

export function fireOpeningConfetti(): void {
  confetti({
    particleCount: 70,
    spread: 86,
    origin: { x: 0.5, y: 0.58 },
    colors: RETRO_COLORS,
    ticks: 210,
    gravity: 0.85,
    scalar: 1.05,
  });

  window.setTimeout(() => {
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 58,
      origin: { x: 0.08, y: 0.65 },
      colors: RETRO_COLORS,
      ticks: 190,
    });
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 58,
      origin: { x: 0.92, y: 0.65 },
      colors: RETRO_COLORS,
      ticks: 190,
    });
  }, 180);
}

export function fireSparklePop(originX = 0.5, originY = 0.5): void {
  confetti({
    particleCount: 28,
    spread: 60,
    startVelocity: 26,
    origin: { x: originX, y: originY },
    colors: ['#D6A954', '#E5A9B0', '#A8CBD8', '#FBF1E0'],
    ticks: 130,
    gravity: 0.95,
    scalar: 0.88,
  });
}

export function fireFinaleConfetti(): void {
  fireOpeningConfetti();
  window.setTimeout(() => {
    confetti({
      particleCount: 55,
      spread: 95,
      origin: { x: 0.5, y: 0.35 },
      colors: RETRO_COLORS,
      ticks: 220,
      gravity: 0.8,
      scalar: 1.08,
    });
  }, 360);
}

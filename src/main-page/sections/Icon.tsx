const shapes = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
  announcements: <><path d="m3 11 15-6v14L3 13z" /><path d="M7 14.6V18a2 2 0 0 0 4 0v-1.8M21 10.5v3" /></>,
  introductions: <><circle cx="10" cy="8" r="4" /><path d="M3 20.5c.6-3.7 3.4-5.5 7-5.5s6.4 1.8 7 5.5M19.5 7.5v6M22.5 10.5h-6" /></>,
  wins: <><path d="M7 3.5h10V10a5 5 0 0 1-10 0z" /><path d="M7 6H3.8v1.5A3.5 3.5 0 0 0 7.3 11M17 6h3.2v1.5a3.5 3.5 0 0 1-3.5 3.5M12 15v3.2M8 20.8h8" /></>,
  like: <path d="M7.5 10.5 11.3 3c1.5 0 2.6 1.2 2.3 2.7L13 9h5.8a2 2 0 0 1 2 2.4l-1.3 6.9a2.2 2.2 0 0 1-2.2 1.7H7.5zM3.5 10.5h4V20h-4z" />,
  comment: <path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 20.7l1.7-5.4A8.5 8.5 0 1 1 21 11.5z" />,
  share: <path d="m14 4.5 7 6.8-7 6.8v-4.2c-5 0-8.6 1.5-11 5.1.7-5.6 4.5-9.6 11-10.2z" />,
  dots: <path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="2.6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.7 4.7L19.5 7" strokeWidth="2.6" pathLength={1} className="tick" />,
  down: <path d="m6 9 6 6 6-6" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  bell: <path d="M6 9.5a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17s2.5-1 2.5-7M10 20a2.2 2.2 0 0 0 4 0" />,
  chat: <path d="M4 4.5h16v12H9.5L4 20.5z" />,
  users: <><circle cx="9" cy="8" r="3.6" /><path d="M2.5 20c.5-3.6 3-5.3 6.5-5.3s6 1.7 6.5 5.3M15.5 4.7a3.6 3.6 0 0 1 0 6.6M18 15.1c2 .7 3.2 2.3 3.5 4.9" /></>,
  book: <path d="M12 6.5C10 4.8 7 4.3 3.5 4.5v13.8c3.5-.2 6.5.3 8.5 2 2-1.7 5-2.2 8.5-2V4.5C17 4.3 14 4.8 12 6.5zM12 6.5v13.8" />,
  bolt: <path d="M13 2.8 4.5 13.5H11l-1 7.7 8.5-10.7H12z" />,
  layout: <><rect x="3.5" y="4" width={17} height={16} rx="2" /><path d="M3.5 9h17M10 9v11" /></>,
  mail: <><rect x="3" y="5" width={18} height={14} rx="2" /><path d="m3.7 6.5 8.3 6.3 8.3-6.3" /></>,
  text: <path d="M4 5h16v11H10l-4.5 4v-4H4zM8 9h8M8 12.2h5" />,
  pin: <path d="M14.5 3 21 9.5l-4 1.5-3.2 5.7-6.5-6.5L13 7zM10.2 13.8 4 20" />,
  play: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  pause: <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none" />,
  lock: <><rect x="5" y="10.5" width={14} height={10} rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  camera: <><rect x="3" y="6.5" width="12.5" height={11} rx="2" /><path d="m15.5 11 5.5-3v8l-5.5-3z" /></>,
  calendar: <><rect x="3.5" y="5" width={17} height="15.5" rx="2" /><path d="M3.5 10h17M8 2.8V7M16 2.8V7" /></>,
  gauge: <path d="M4 18.5a9 9 0 1 1 16 0M12 14l4-5" />,
  rocket: <path d="M14.5 4.5C17 3 20.5 3.5 20.5 3.5s.5 3.5-1 6L13 17l-6-6zM7.5 10.5 4 11.5l-1 3 4-.5M13.5 16.5l-1 3.5-3 1 .5-4M5 19l2-2" />,
  card: <><rect x="3" y="5.5" width={18} height={13} rx="2" /><path d="M3 10h18M6.5 15h4" /></>,
  send: <path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z" />,
  layers: <path d="m12 3 9 5-9 5-9-5zM3.5 12.5 12 17l8.5-4.5M3.5 16.8 12 21.3l8.5-4.5" />,
  link: <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />,
  image: <><rect x="3.5" y="4.5" width={17} height={15} rx="2" /><path d="m4 17 5-5 4 4 3-3 4.5 4.5M15.5 9h.01" /></>,
};

export function Icon({ name, className = '' }: { name: keyof typeof shapes; className?: string }) {
  return (
    <svg className={`ic ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}

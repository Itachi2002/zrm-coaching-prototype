// Decorative, lightweight line icons. No external icon package required.
const shapes={
 strength:'M6 4v16M3 8v8M6 12h12M18 4v16M21 8v8',
 'fat-loss':'M12 3c-2 4-6 7-6 12a6 6 0 0 0 12 0c0-5-4-8-6-12Z M9 16c0 2 1 3 3 3',
 confidence:'M12 22s8-3 8-11V5l-8-3-8 3v6c0 8 8 11 8 11Z M9 12l2 2 4-5',
 consistency:'M4 5h16v16H4z M8 3v4M16 3v4M4 10h16M8 15l2 2 5-5',
 progress:'M3 19h18M4 15l5-5 4 3 7-8M15 5h5v5',
 'body-beyond':'M4 4h16v12H4z M8 20h8M12 16v4 M8 11l2-2 2 3 3-4',
 'personal-training':'M6 5v14M3 8v8M6 12h12M18 5v14M21 8v8',
 combined:'M9 15l6-6M7 17l-2 2a4 4 0 0 1-5-5l5-5a4 4 0 0 1 6 0M17 7l2-2a4 4 0 0 1 5 5l-5 5a4 4 0 0 1-6 0',
 chat:'M20 11a8 8 0 0 1-8 8H5l1-4a8 8 0 1 1 14-4ZM8 11h.01M12 11h.01M16 11h.01',
 plan:'M7 4h10v3H7z M5 6H3v15h18V6h-2M7 12h10M7 16h7',
 heart:'M12 21S3 15 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 7-9 13-9 13Z',
 repeat:'M20 10a8 8 0 1 0-2 8M20 4v6h-6',
 layers:'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
 book:'M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1ZM12 5v15',
 check:'M5 12l4 4L19 6',
 arrow:'M4 12h15m-6-6 6 6-6 6',
}
export default function Icon({name='check',className=''}){return <span className={`zrm-icon ${className}`} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={shapes[name]||shapes.check}/></svg></span>}

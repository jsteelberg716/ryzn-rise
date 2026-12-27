/** The iPhone's own top line and the app's tab bar, as in RYZN 1.9. */
export const StatusBar = () => (
  <div className="ios-status">
    <b>9:41</b>
    <i className="ios-island" />
    <span>
      <svg viewBox="0 0 18 12" width="18" height="12" fill="currentColor">
        <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" />
        <rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg viewBox="0 0 17 12" width="17" height="12" fill="currentColor">
        <path d="M8.5 2.4c2.3 0 4.4.9 6 2.4l1.1-1.2A10.3 10.3 0 0 0 8.500.7 10.3 10.3 0 0 0 1.400 3.600l1.100 1.200a8.600 8.600 0 0 1 6-2.400zm0 3.700c1.300 0 2.500.5 3.400 1.300l1.200-1.200a6.700 6.700 0 0 0-9.200 0l1.200 1.200c.9-.8 2.100-1.300 3.400-1.300zm2.100 2.700a3.100 3.100 0 0 0-4.200 0l2.100 2.200z" />
      </svg>
      <svg viewBox="0 0 27 13" width="27" height="13" fill="none">
        <rect x=".5" y=".5" width="23" height="12" rx="3.800" stroke="currentColor" opacity=".4" />
        <rect x="2" y="2" width="20" height="9" rx="2.500" fill="currentColor" />
        <path d="M25 4.500v4c.8-.3 1.400-1.100 1.400-2s-.6-1.700-1.400-2z" fill="currentColor" opacity=".45" />
      </svg>
    </span>
  </div>
);

const TABS = [
  {
    name: 'Workout',
    icon: (
      <svg viewBox="0 0 34 28" width="33" height="27" fill="currentColor">
        <circle cx="17" cy="3.600" r="3.300" />
        <path d="M4 10.200h26v2.200H4z" /><rect x="5" y="6.800" width="3" height="9" rx="1" /><rect x="26" y="6.800" width="3" height="9" rx="1" />
        <rect x="1.600" y="8.600" width="2.400" height="5.400" rx="1" /><rect x="30" y="8.600" width="2.400" height="5.400" rx="1" />
        <path d="M11.500 9h11l-2 9.500 1.700 8.500h-3.400L17 20.500 15.200 27h-3.400l1.700-8.500z" />
      </svg>
    ),
  },
  {
    name: 'Fuel',
    icon: (
      <svg viewBox="0 0 24 28" width="23" height="27" fill="currentColor">
        <path d="M14.600 1 3 16h7.300L8.600 27 21 11.600h-7.600z" />
      </svg>
    ),
  },
  {
    name: 'Profile',
    icon: (
      <svg viewBox="0 0 28 28" width="26" height="26" fill="currentColor">
        <circle cx="14" cy="8.500" r="6.300" /><path d="M2.500 26c0-5.800 5-9 11.500-9s11.500 3.200 11.500 9z" />
      </svg>
    ),
  },
];

export const TabBar = ({ on }: { on: 'Workout' | 'Fuel' }) => (
  <div className="app-tabs">
    {TABS.map((t) => (
      <span key={t.name} className={t.name === on ? 'on' : undefined}>
        {t.icon}
        {t.name}
      </span>
    ))}
  </div>
);

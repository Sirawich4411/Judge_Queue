type DoorRole =
  | 'team'
  | 'judge'
  | 'referee'
  | 'queuedesk'
  | 'coordinator'
  | 'advisor'
  | 'marketing'
  | 'liveboard';

type SectionId =
  | 'floor'
  | 'referee'
  | 'event'
  | 'teams'
  | 'panels'
  | 'conflicts'
  | 'import'
  | 'scores';

type QueueStatus = 'Requesting' | 'On the way' | 'Interviewing' | 'Complete';

interface DoorConfig {
  id: DoorRole;
  title: string;
  caps: string;
  defaultCode: string;
  colorClass: string;
  description: string;
}

interface QueueTicket {
  id: string;
  teamNumber: string;
  teamName: string;
  panel: string;
  status: QueueStatus;
  waitTime: string;
  lang: 'EN' | 'TH' | 'Both';
}

interface FlaggedTeam {
  number: string;
  name: string;
  severity: 'DQ' | 'Minor' | 'Warning' | 'Good';
  flagCount: number;
  reason: string;
}

interface TeamRecord {
  number: string;
  name: string;
  pit: string;
  notebook: 'Ungraded' | 'Developing' | 'Fully Developed';
  division: 'ES' | 'IMS' | 'MS' | 'HS';
  panel: string;
  lang: 'EN' | 'TH' | 'Both';
  status: 'Complete' | 'Pending' | 'In Queue';
  flaggedForReview?: boolean;
}

interface JudgeMember {
  id: string;
  name: string;
  panel: string;
}

interface ConflictRule {
  id: string;
  judgeName: string;
  teamNumber: string;
  reason: string;
}

interface AppState {
  theme: 'dark' | 'light';
  currentDoor: DoorRole | null;
  staffName: string;
  activeSection: SectionId;
  eventFormat: string;
  maxPerPanel: number;
  teamSearch: string;
  langFilter: string;
  panelTab: 'judges' | 'panels';
  tickets: QueueTicket[];
  flags: FlaggedTeam[];
  teams: TeamRecord[];
  judges: JudgeMember[];
  conflicts: ConflictRule[];
}

const DOORS: Record<DoorRole, DoorConfig> = {
  team: {
    id: 'team',
    title: 'Team',
    caps: 'TEAM PORTAL',
    defaultCode: 'TEAM2026',
    colorClass: 'bg-sky',
    description: 'Enter your team code to track interview status.',
  },
  judge: {
    id: 'judge',
    title: 'Judge',
    caps: 'JUDGE',
    defaultCode: 'JUDGE26',
    colorClass: 'bg-blue',
    description: 'Judges sign in here to manage pit interviews.',
  },
  referee: {
    id: 'referee',
    title: 'Referee',
    caps: 'REFEREE',
    defaultCode: 'REF26',
    colorClass: 'bg-orange',
    description: 'Referees log match conduct and rule flags.',
  },
  queuedesk: {
    id: 'queuedesk',
    title: 'Queue desk',
    caps: 'QUEUE DESK',
    defaultCode: 'QUEUE26',
    colorClass: 'bg-teal',
    description: 'Manage team dispatch and interview flow.',
  },
  coordinator: {
    id: 'coordinator',
    title: 'Coordinator',
    caps: 'COORDINATOR',
    defaultCode: 'COORD26',
    colorClass: 'bg-indigo',
    description: 'Coordinate pit runners and panel schedules.',
  },
  advisor: {
    id: 'advisor',
    title: 'Judge Advisor',
    caps: 'JUDGE ADVISOR',
    defaultCode: 'JAADMIN26',
    colorClass: 'bg-purple',
    description: 'Judge Advisors sign in here to run the event.',
  },
  marketing: {
    id: 'marketing',
    title: 'Marketing',
    caps: 'MARKETING',
    defaultCode: 'MEDIA26',
    colorClass: 'bg-pink',
    description: 'View interview highlights and award winners.',
  },
  liveboard: {
    id: 'liveboard',
    title: 'Live board',
    caps: 'LIVE BOARD',
    defaultCode: '',
    colorClass: 'bg-slate',
    description: 'Public pit status display.',
  },
};

const PIXEL_AVATARS: Record<DoorRole, string> = {
  advisor: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="5" y="2" width="6" height="2" fill="#3b2314"/>
    <rect x="4" y="3" width="8" height="2" fill="#3b2314"/>
    <rect x="5" y="5" width="6" height="5" fill="#fed7aa"/>
    <rect x="6" y="6" width="1" height="2" fill="#1e293b"/>
    <rect x="9" y="6" width="1" height="2" fill="#1e293b"/>
    <rect x="3" y="10" width="10" height="5" fill="#6d28d9"/>
    <rect x="7" y="10" width="2" height="5" fill="#ffffff"/>
    <rect x="7" y="11" width="2" height="3" fill="#1e293b"/>
  </svg>`,
  judge: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="5" y="2" width="6" height="3" fill="#1e293b"/>
    <rect x="5" y="5" width="6" height="5" fill="#fed7aa"/>
    <rect x="6" y="6" width="1" height="2" fill="#0f172a"/>
    <rect x="9" y="6" width="1" height="2" fill="#0f172a"/>
    <rect x="3" y="10" width="10" height="5" fill="#1d4ed8"/>
    <rect x="7" y="10" width="2" height="4" fill="#e2e8f0"/>
  </svg>`,
  referee: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="4" y="2" width="8" height="3" fill="#f97316"/>
    <rect x="5" y="5" width="6" height="5" fill="#fed7aa"/>
    <rect x="4" y="10" width="8" height="5" fill="#ffffff"/>
    <rect x="5" y="10" width="1" height="5" fill="#0f172a"/>
    <rect x="8" y="10" width="1" height="5" fill="#0f172a"/>
    <rect x="11" y="10" width="1" height="5" fill="#0f172a"/>
  </svg>`,
  queuedesk: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="4" y="2" width="8" height="4" fill="#451a03"/>
    <rect x="5" y="5" width="6" height="5" fill="#fed7aa"/>
    <rect x="3" y="10" width="10" height="5" fill="#0d9488"/>
  </svg>`,
  coordinator: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="3" y="3" width="4" height="3" fill="#1e293b"/>
    <rect x="9" y="3" width="4" height="3" fill="#451a03"/>
    <rect x="3" y="6" width="4" height="4" fill="#fed7aa"/>
    <rect x="9" y="6" width="4" height="4" fill="#fed7aa"/>
    <rect x="2" y="10" width="12" height="5" fill="#1e3a8a"/>
  </svg>`,
  marketing: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="4" y="2" width="8" height="3" fill="#78350f"/>
    <rect x="5" y="5" width="6" height="5" fill="#fed7aa"/>
    <rect x="3" y="10" width="10" height="5" fill="#db2777"/>
  </svg>`,
  team: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="4" y="2" width="8" height="3" fill="#0284c7"/>
    <rect x="5" y="5" width="6" height="5" fill="#fed7aa"/>
    <rect x="3" y="10" width="10" height="5" fill="#2563eb"/>
  </svg>`,
  liveboard: `<svg viewBox="0 0 16 16" width="36" height="36" shape-rendering="crispEdges">
    <rect x="2" y="3" width="12" height="10" fill="#1e293b"/>
    <rect x="3" y="4" width="4" height="2" fill="#ef4444"/>
    <rect x="3" y="7" width="4" height="2" fill="#22c55e"/>
    <rect x="9" y="7" width="4" height="2" fill="#3b82f6"/>
  </svg>`,
};

const state: AppState = {
  theme: 'dark',
  currentDoor: null,
  staffName: '',
  activeSection: 'floor',
  eventFormat: 'VEX IQ · Blended',
  maxPerPanel: 10,
  teamSearch: '',
  langFilter: 'ALL',
  panelTab: 'judges',
  tickets: [
    {
      id: 't1',
      teamNumber: '11223344',
      teamName: 'adminTeam',
      panel: 'adminPanel',
      status: 'Requesting',
      waitTime: '30h 41m',
      lang: 'EN',
    },
  ],
  flags: [
    { number: '93939X', name: 'Challengers', severity: 'DQ', flagCount: 4, reason: 'G12 Entanglement / Pinning' },
    { number: '71298S', name: 'KPIS-Tusker B', severity: 'DQ', flagCount: 2, reason: 'Driver station interference' },
    { number: '93939B', name: 'Tech Tonics', severity: 'DQ', flagCount: 2, reason: 'Expansion limit violation' },
    { number: '97908A', name: 'AIKIDS RANGERS', severity: 'DQ', flagCount: 1, reason: 'Illegal starting configuration' },
    { number: '55580D', name: 'POTATO CHIP Robotics', severity: 'Minor', flagCount: 6, reason: 'Controller touched during auto' },
    { number: '93939D', name: 'Cypher', severity: 'Minor', flagCount: 5, reason: 'Late to match queue' },
    { number: '30112K', name: '30112K', severity: 'Minor', flagCount: 3, reason: 'Safety glasses reminder' },
  ],
  teams: [
    { number: '14155M', name: 'WYNONNA', pit: 'Pit A1', notebook: 'Fully Developed', division: 'IMS', panel: 'F.Foxtrot', lang: 'TH', status: 'Complete', flaggedForReview: true },
    { number: '18817A', name: 'KMIDS A', pit: 'Pit A2', notebook: 'Developing', division: 'IMS', panel: 'A.Alpha', lang: 'EN', status: 'Complete' },
    { number: '18817B', name: 'KMIDS B', pit: 'Pit A3', notebook: 'Fully Developed', division: 'ES', panel: 'H.Hotel', lang: 'TH', status: 'Complete' },
    { number: '93939X', name: 'Challengers', pit: 'Pit B1', notebook: 'Fully Developed', division: 'IMS', panel: 'B.Bravo', lang: 'EN', status: 'Complete', flaggedForReview: true },
    { number: '55580D', name: 'POTATO CHIP', pit: 'Pit C4', notebook: 'Ungraded', division: 'ES', panel: 'C.Charlie', lang: 'Both', status: 'Complete', flaggedForReview: true },
  ],
  judges: [
    { id: 'j1', name: 'Poramet Fuangp...', panel: '' },
    { id: 'j2', name: 'Tom Grebbell', panel: '' },
    { id: 'j3', name: 'Jenphop khongn...', panel: '' },
    { id: 'j4', name: 'Prawpan Pudklay', panel: '' },
    { id: 'j5', name: 'Mervin Ivan Clark', panel: 'A.Alpha' },
    { id: 'j6', name: 'John Daryl Estigoy', panel: 'A.Alpha' },
  ],
  conflicts: [
    { id: 'c1', judgeName: 'Poramet Fuangp...', teamNumber: '18817A', reason: 'Same school affiliation (KMIDS)' },
    { id: 'c2', judgeName: 'Tom Grebbell', teamNumber: '71298S', reason: 'Mentor relationship' },
    { id: 'c3', judgeName: 'Mervin Ivan Clark', teamNumber: '93939X', reason: 'Family conflict declared' },
  ],
};

const PANELS_LIST = ['A.Alpha', 'B.Bravo', 'C.Charlie', 'D.Delta', 'E.Echo', 'F.Foxtrot', 'G.Golf', 'H.Hotel', 'adminPanel'];

function init(): void {
  // Populate Door Avatars
  document.querySelectorAll<HTMLElement>('[data-avatar]').forEach((el) => {
    const key = el.dataset.avatar as DoorRole;
    if (key && PIXEL_AVATARS[key]) {
      el.innerHTML = PIXEL_AVATARS[key];
    }
  });

  // Theme Toggle
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
  });

  // Door Selection
  document.querySelectorAll<HTMLButtonElement>('[data-door]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const door = btn.dataset.door as DoorRole;
      if (door === 'liveboard') {
        openBigScreenBoard();
        return;
      }
      openSignIn(door);
    });
  });

  // Back to Doors
  document.getElementById('back-to-doors')?.addEventListener('click', () => {
    showView('doors');
  });

  // Sign-In Form Submit
  document.getElementById('signin-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const codeInput = document.getElementById('access-code') as HTMLInputElement;
    const nameInput = document.getElementById('staff-name') as HTMLInputElement;
    const errorEl = document.getElementById('signin-error')!;

    if (!codeInput.value.trim()) {
      errorEl.classList.remove('hidden');
      return;
    }

    errorEl.classList.add('hidden');
    state.staffName = nameInput.value.trim();

    // Show Verified Animation
    document.getElementById('signin-form')?.classList.add('hidden');
    const verifiedBox = document.getElementById('verified-state')!;
    verifiedBox.classList.remove('hidden');

    const cfg = DOORS[state.currentDoor || 'advisor'];
    document.getElementById('verified-avatar')!.innerHTML = PIXEL_AVATARS[cfg.id];
    document.getElementById('verified-title')!.textContent = `Signed in as ${cfg.title}`;

    setTimeout(() => {
      enterWorkspace();
    }, 1100);
  });

  // Sign Out Handlers
  const handleSignOut = () => {
    closeDrawer();
    state.currentDoor = null;
    document.getElementById('menu-btn')?.classList.add('hidden');
    document.getElementById('role-header')?.classList.add('hidden');
    document.getElementById('brand-header')?.classList.remove('hidden');
    showView('doors');
  };

  document.getElementById('signout-btn')?.addEventListener('click', handleSignOut);
  document.getElementById('drawer-signout')?.addEventListener('click', handleSignOut);

  // Drawer Controls
  document.getElementById('menu-btn')?.addEventListener('click', openDrawer);
  document.getElementById('close-drawer')?.addEventListener('click', closeDrawer);
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);

  document.querySelectorAll<HTMLButtonElement>('.nav-item').forEach((item) => {
    item.addEventListener('click', () => {
      const section = item.dataset.section as SectionId;
      state.activeSection = section;
      document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
      item.classList.add('active');
      closeDrawer();
      renderSection();
    });
  });

  // Big-screen modal close
  document.getElementById('close-bigscreen')?.addEventListener('click', () => {
    document.getElementById('bigscreen-modal')?.classList.add('hidden');
  });
}

function showView(view: 'doors' | 'signin' | 'app'): void {
  document.getElementById('view-doors')?.classList.toggle('hidden', view !== 'doors');
  document.getElementById('view-signin')?.classList.toggle('hidden', view !== 'signin');
  document.getElementById('view-app')?.classList.toggle('hidden', view !== 'app');
}

function openSignIn(door: DoorRole): void {
  state.currentDoor = door;
  const cfg = DOORS[door];

  const topEl = document.getElementById('lanyard-top')!;
  topEl.className = `lanyard-header ${cfg.colorClass}`;
  document.getElementById('lanyard-role-caps')!.textContent = cfg.caps;
  document.getElementById('lanyard-avatar')!.innerHTML = PIXEL_AVATARS[door];
  document.getElementById('lanyard-role-label')!.textContent = cfg.title;
  document.getElementById('signin-heading')!.textContent = `${cfg.title} sign in`;
  document.getElementById('signin-desc')!.textContent = cfg.description;

  const codeInput = document.getElementById('access-code') as HTMLInputElement;
  codeInput.value = cfg.defaultCode;

  document.getElementById('signin-form')?.classList.remove('hidden');
  document.getElementById('verified-state')?.classList.add('hidden');
  showView('signin');
}

function enterWorkspace(): void {
  const cfg = DOORS[state.currentDoor || 'advisor'];

  document.getElementById('brand-header')?.classList.add('hidden');
  document.getElementById('menu-btn')?.classList.remove('hidden');
  document.getElementById('role-header')?.classList.remove('hidden');

  document.getElementById('header-avatar')!.innerHTML = PIXEL_AVATARS[cfg.id];
  document.getElementById('header-role-name')!.textContent = cfg.title;
  document.getElementById('header-user-name')!.textContent = state.staffName || '';
  document.getElementById('drawer-user-info')!.textContent = state.staffName
    ? `${state.staffName} · ${cfg.title}`
    : cfg.title;

  state.activeSection = 'floor';
  showView('app');
  renderSection();
}

function openDrawer(): void {
  document.getElementById('drawer-backdrop')?.classList.remove('hidden');
  document.getElementById('sections-drawer')?.classList.remove('hidden');
}

function closeDrawer(): void {
  document.getElementById('drawer-backdrop')?.classList.add('hidden');
  document.getElementById('sections-drawer')?.classList.add('hidden');
}

function openBigScreenBoard(): void {
  const modal = document.getElementById('bigscreen-modal')!;
  const grid = document.getElementById('bigscreen-grid')!;
  grid.innerHTML = state.teams
    .map(
      (t) => `
      <div class="tile-card">
        <div style="font-weight:800;font-size:1.1rem">${t.number}</div>
        <div class="muted" style="font-size:0.85rem;margin:2px 0 8px">${t.name}</div>
        <span class="pill-complete">${t.status}</span>
      </div>`
    )
    .join('');
  modal.classList.remove('hidden');
}

function renderSection(): void {
  const container = document.getElementById('app-content')!;
  const subTitle = document.getElementById('subbar-title')!;
  const subBadge = document.getElementById('subbar-badge')!;

  switch (state.activeSection) {
    case 'floor': {
      const reqCount = state.tickets.filter((t) => t.status === 'Requesting').length;
      const wayCount = state.tickets.filter((t) => t.status === 'On the way').length;
      const intCount = state.tickets.filter((t) => t.status === 'Interviewing').length;
      const compCount = 38 + state.tickets.filter((t) => t.status === 'Complete').length;

      subTitle.textContent = 'Floor';
      subBadge.innerHTML = `<span class="badge-orange">${reqCount} requesting</span>`;
      document.getElementById('nav-badge-floor')!.textContent = String(reqCount);

      container.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-cell"><div class="kpi-num">${reqCount}</div><div class="kpi-label">🟠 Requesting</div></div>
          <div class="kpi-cell"><div class="kpi-num">${wayCount}</div><div class="kpi-label">🔵 On the way</div></div>
          <div class="kpi-cell"><div class="kpi-num">${intCount}</div><div class="kpi-label">🟣 Interviewing</div></div>
          <div class="kpi-cell"><div class="kpi-num">${compCount}</div><div class="kpi-label">🟢 Complete</div></div>
        </div>

        <button id="open-board-btn" class="btn-outline">Open big-screen board ↗</button>

        <div class="panel-strip">
          <div class="panel-mini"><strong>A.Alpha</strong><span class="muted">0 teams</span></div>
          <div class="panel-mini"><strong>B.Bra...</strong><span class="muted">0 teams</span></div>
          <div class="panel-mini"><strong>C.Ch...</strong><span class="muted">0 teams</span></div>
          <div class="panel-mini"><strong>D.Delta</strong><span class="muted">0 teams</span></div>
          <div class="panel-mini"><strong>E.Echo</strong><span class="muted">0 teams</span></div>
        </div>

        ${state.tickets
          .filter((t) => t.status !== 'Complete')
          .map((t) => {
            const nextLabel =
              t.status === 'Requesting'
                ? 'On our way'
                : t.status === 'On the way'
                ? 'Start Interview'
                : 'Mark Complete';
            return `
            <div class="card-box">
              <div style="display:flex;align-items:center;gap:8px">
                <strong style="font-size:1.25rem">${t.panel}</strong>
                <span class="tag-lang">Whole event</span>
              </div>
              <div class="muted" style="font-size:0.85rem;margin-top:2px">admin book</div>
              <div style="font-size:0.85rem;margin-top:4px;color:var(--orange)">1 waiting <span class="muted">· panel free</span></div>

              <div class="queue-ticket">
                <div class="ticket-top">
                  <span class="ticket-num">${t.teamNumber}</span>
                  <span>${t.teamName}</span>
                </div>
                <div class="ticket-meta">
                  <span class="badge-orange">${t.status}</span>
                  <span class="muted">${t.waitTime}</span>
                  <span class="tag-lang">${t.lang}</span>
                </div>
                <div class="action-row">
                  <button class="btn-sky" data-advance="${t.id}">${nextLabel}</button>
                  <button class="btn-more" data-reset="${t.id}">···</button>
                </div>
              </div>
            </div>`;
          })
          .join('')}
      `;

      document.getElementById('open-board-btn')?.addEventListener('click', openBigScreenBoard);
      container.querySelectorAll<HTMLButtonElement>('[data-advance]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ticket = state.tickets.find((x) => x.id === btn.dataset.advance);
          if (!ticket) return;
          if (ticket.status === 'Requesting') ticket.status = 'On the way';
          else if (ticket.status === 'On the way') ticket.status = 'Interviewing';
          else ticket.status = 'Complete';
          renderSection();
        });
      });
      break;
    }

    case 'referee': {
      subTitle.textContent = 'Referee';
      subBadge.innerHTML = `<span class="muted">54 flags</span>`;

      container.innerHTML = `
        <div class="kpi-grid">
          <div class="kpi-cell"><div class="kpi-num">4</div><div class="kpi-label">⚪ DQ</div></div>
          <div class="kpi-cell"><div class="kpi-num">33</div><div class="kpi-label">🟠 Minor</div></div>
          <div class="kpi-cell"><div class="kpi-num">0</div><div class="kpi-label">🟡 Warning</div></div>
          <div class="kpi-cell"><div class="kpi-num">17</div><div class="kpi-label">🟢 Good</div></div>
        </div>

        <p class="muted" style="font-size:0.85rem;line-height:1.45;margin-bottom:16px">
          Recorded by referees on their own page. Judges see these against the teams they are judging; teams and the queue desk do not.
        </p>

        <div style="display:flex;justify-content:space-between;margin-bottom:10px">
          <strong>Flagged teams</strong>
          <span class="muted">27</span>
        </div>

        ${state.flags
          .map(
            (f) => `
          <div class="list-row">
            <div>
              <strong>${f.number}</strong> <span class="muted">${f.name}</span>
            </div>
            <div style="display:flex;align-items:center;gap:10px">
              <span class="${f.severity === 'DQ' ? 'pill-dq' : 'pill-minor'}">${f.severity}</span>
              <span class="muted">⚑ ${f.flagCount} ›</span>
            </div>
          </div>`
          )
          .join('')}
      `;
      break;
    }

    case 'event': {
      subTitle.textContent = 'Event';
      subBadge.innerHTML = `<span class="muted">${state.eventFormat}</span>`;

      const options = [
        {
          name: 'VEX IQ · Standard',
          sub: 'Elementary School + IQ Middle School',
          detail: '22 awards · every award per division',
        },
        {
          name: 'VEX IQ · Blended',
          sub: 'Elementary School + IQ Middle School',
          detail: '13 awards · Excellence and Design per division, 9 for the whole event',
        },
        {
          name: 'V5RC · Standard',
          sub: 'V5RC Middle School + High School',
          detail: '22 awards · every award per division',
        },
        {
          name: 'V5RC · Blended',
          sub: 'V5RC Middle School + High School',
          detail: '13 awards · Excellence and Design per division, 9 for the whole event',
        },
      ];

      container.innerHTML = `
        <h2 style="margin-bottom:6px">Event setup</h2>
        <p class="muted" style="font-size:0.9rem;margin-bottom:16px">
          Pick what this event runs. It decides the divisions and how awards are given.
        </p>

        ${options
          .map((opt) => {
            const isSelected = state.eventFormat === opt.name;
            return `
            <div class="event-option ${isSelected ? 'selected' : ''}" data-event="${opt.name}">
              <div>
                <div style="font-weight:700">
                  ${opt.name}
                  ${isSelected ? '<span class="saved-badge">✓ Saved</span>' : ''}
                </div>
                <div style="font-size:0.88rem;margin-top:4px">${opt.sub}</div>
                <div class="muted" style="font-size:0.8rem;margin-top:2px">${opt.detail}</div>
              </div>
              <div style="font-size:1.3rem">${isSelected ? '🔵' : '⚪'}</div>
            </div>`;
          })
          .join('')}
      `;

      container.querySelectorAll<HTMLElement>('[data-event]').forEach((card) => {
        card.addEventListener('click', () => {
          state.eventFormat = card.dataset.event || state.eventFormat;
          renderSection();
        });
      });
      break;
    }

    case 'teams': {
      subTitle.textContent = 'Teams';
      subBadge.innerHTML = `<span class="muted">40 teams · 9 panels</span>`;

      const filtered = state.teams.filter((t) => {
        const q = state.teamSearch.toLowerCase();
        const matchesQuery = t.number.toLowerCase().includes(q) || t.name.toLowerCase().includes(q);
        const matchesLang = state.langFilter === 'ALL' || t.lang === state.langFilter;
        return matchesQuery && matchesLang;
      });

      container.innerHTML = `
        <div style="background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.35);color:#fca5a5;padding:12px 14px;border-radius:12px;margin-bottom:12px;font-weight:600">
          🚩 5 teams marked for review
        </div>

        <input id="team-search" class="input-text" placeholder="Filter by number or name" value="${state.teamSearch}" />

        <div style="display:flex;gap:10px;align-items:center;margin:12px 0">
          <input type="number" class="input-text" style="width:76px;text-align:center" value="${state.maxPerPanel}" />
          <button id="auto-assign-btn" class="btn-outline" style="flex:1">Auto-assign 0 unassigned</button>
        </div>

        <div class="chip-row">
          <span class="muted" style="font-size:0.75rem;align-self:center">LANGUAGE</span>
          ${['ALL', 'EN', 'TH', 'Both']
            .map(
              (l) =>
                `<button class="chip ${state.langFilter === l ? 'active' : ''}" data-lang="${l}">${l}</button>`
            )
            .join('')}
        </div>

        <div style="margin-top:12px">
          ${filtered
            .map(
              (t) => `
            <div class="list-row">
              <div>
                <div style="display:flex;align-items:center;gap:6px">
                  <strong style="font-size:1.05rem">${t.number}</strong>
                  <span>${t.name}</span>
                  ${t.flaggedForReview ? '<span style="color:#ef4444">🚩</span>' : ''}
                  <span class="tag-lang">${t.lang}</span>
                </div>
                <div class="muted" style="font-size:0.8rem;margin-top:3px">
                  ${t.pit} · ${t.notebook} · ${t.division} · ${t.panel}
                </div>
              </div>
              <span class="pill-complete">${t.status}</span>
            </div>`
            )
            .join('')}
        </div>
      `;

      document.getElementById('team-search')?.addEventListener('input', (e) => {
        state.teamSearch = (e.target as HTMLInputElement).value;
        renderSection();
      });

      container.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.langFilter = btn.dataset.lang || 'ALL';
          renderSection();
        });
      });
      break;
    }

    case 'panels': {
      subTitle.textContent = 'Panels';
      subBadge.innerHTML = `<span class="muted">9 panels</span>`;

      const unassigned = state.judges.filter((j) => !j.panel);
      const assigned = state.judges.filter((j) => j.panel);

      container.innerHTML = `
        <div class="segmented">
          <button class="seg-btn ${state.panelTab === 'judges' ? 'active' : ''}" data-ptab="judges">
            Judges (${state.judges.length})
          </button>
          <button class="seg-btn ${state.panelTab === 'panels' ? 'active' : ''}" data-ptab="panels">
            Panels (9)
          </button>
        </div>

        ${
          state.panelTab === 'judges'
            ? `
          <div class="card-box">
            <div class="section-label" style="margin-top:0">NOT ON A PANEL (${unassigned.length})</div>
            ${unassigned
              .map(
                (j) => `
              <div class="list-row">
                <strong>${j.name}</strong>
                <select class="select-input" style="width:140px;padding:6px 10px" data-judge-assign="${j.id}">
                  <option value="">— none —</option>
                  ${PANELS_LIST.map((p) => `<option value="${p}">${p}</option>`).join('')}
                </select>
              </div>`
              )
              .join('')}

            <div class="section-label">A.ALPHA · WE (${assigned.length})</div>
            ${assigned
              .map(
                (j) => `
              <div class="list-row">
                <strong>${j.name}</strong>
                <select class="select-input" style="width:140px;padding:6px 10px" data-judge-assign="${j.id}">
                  <option value="">— none —</option>
                  ${PANELS_LIST.map(
                    (p) => `<option value="${p}" ${j.panel === p ? 'selected' : ''}>${p}</option>`
                  ).join('')}
                </select>
              </div>`
              )
              .join('')}
          </div>
          <button id="add-judge-btn" class="btn-primary full-width">+ New judge</button>
        `
            : `
          <div>
            ${PANELS_LIST.map(
              (p) => `
              <div class="list-row">
                <div>
                  <strong>${p}</strong>
                  <div class="muted" style="font-size:0.8rem">Whole event · Active</div>
                </div>
                <span class="tag-lang">${state.judges.filter((j) => j.panel === p).length} judges</span>
              </div>`
            ).join('')}
          </div>`
        }
      `;

      container.querySelectorAll<HTMLButtonElement>('[data-ptab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.panelTab = btn.dataset.ptab as 'judges' | 'panels';
          renderSection();
        });
      });

      container.querySelectorAll<HTMLSelectElement>('[data-judge-assign]').forEach((sel) => {
        sel.addEventListener('change', () => {
          const judge = state.judges.find((j) => j.id === sel.dataset.judgeAssign);
          if (judge) {
            judge.panel = sel.value;
            renderSection();
          }
        });
      });

      document.getElementById('add-judge-btn')?.addEventListener('click', () => {
        const name = prompt('Enter new judge full name:');
        if (name && name.trim()) {
          state.judges.push({ id: `j${Date.now()}`, name: name.trim(), panel: '' });
          renderSection();
        }
      });
      break;
    }

    case 'conflicts': {
      subTitle.textContent = 'Conflicts';
      subBadge.innerHTML = `<span class="muted">${state.conflicts.length} active</span>`;

      container.innerHTML = `
        <p class="muted" style="margin-bottom:12px">Judges prevented from interviewing specific teams due to school or mentor affiliations.</p>
        ${state.conflicts
          .map(
            (c) => `
          <div class="list-row">
            <div>
              <strong>${c.judgeName}</strong> ↔ <span class="tag-lang">${c.teamNumber}</span>
              <div class="muted" style="font-size:0.82rem;margin-top:4px">${c.reason}</div>
            </div>
            <button class="link-btn" data-del-conflict="${c.id}">Remove</button>
          </div>`
          )
          .join('')}
      `;

      container.querySelectorAll<HTMLButtonElement>('[data-del-conflict]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.conflicts = state.conflicts.filter((c) => c.id !== btn.dataset.delConflict);
          renderSection();
        });
      });
      break;
    }

    case 'import': {
      subTitle.textContent = 'Import';
      subBadge.innerHTML = `<span class="muted">Tournament Manager CSV</span>`;

      container.innerHTML = `
        <div class="card-box">
          <h3>Import Teams & Divisions</h3>
          <p class="muted" style="font-size:0.85rem;margin:6px 0 12px">
            Paste CSV data exported from VEX Tournament Manager (Team Number, Team Name, Division, Pit).
          </p>
          <textarea id="csv-input" class="input-text" rows="5" placeholder="2026A,RoboTitans,IMS,Pit D1"></textarea>
          <button id="run-import-btn" class="btn-primary full-width">Import CSV Teams</button>
        </div>
      `;

      document.getElementById('run-import-btn')?.addEventListener('click', () => {
        const raw = (document.getElementById('csv-input') as HTMLTextAreaElement).value.trim();
        if (!raw) return;
        raw.split('\n').forEach((line) => {
          const [number, name, division, pit] = line.split(',').map((s) => s.trim());
          if (number && name) {
            state.teams.unshift({
              number,
              name,
              pit: pit || 'Pit Z1',
              notebook: 'Ungraded',
              division: (division as TeamRecord['division']) || 'IMS',
              panel: 'A.Alpha',
              lang: 'EN',
              status: 'Pending',
            });
          }
        });
        state.activeSection = 'teams';
        renderSection();
      });
      break;
    }

    case 'scores': {
      subTitle.textContent = 'Scores';
      subBadge.innerHTML = `<span class="muted">Award Deliberations</span>`;

      container.innerHTML = `
        <div class="card-box">
          <h3>Excellence & Design Rankings</h3>
          <p class="muted" style="font-size:0.85rem;margin-bottom:12px">Format: ${state.eventFormat}</p>
          ${state.teams
            .map(
              (t, idx) => `
            <div class="list-row">
              <div>
                <strong>#${idx + 1} · ${t.number}</strong> <span class="muted">${t.name}</span>
                <div class="muted" style="font-size:0.8rem">${t.notebook} · ${t.division}</div>
              </div>
              <span class="pill-complete">Finalist</span>
            </div>`
            )
            .join('')}
        </div>
      `;
      break;
    }
  }
}

document.addEventListener('DOMContentLoaded', init);
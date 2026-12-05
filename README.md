# Judge Queue · VEX IQ & V5RC

A lightweight, responsive web application for managing robotics competition pit interviews, judging panels, referee conduct flags, and live floor queues for **VEX IQ** and **V5RC** events.

🌐 **Live Demo:** [judge-queue.vercel.app](https://judge-queue.vercel.app)

---

## Features

- **Role-Based Access Portals:** Dedicated sign-in doors with passcodes for **Team**, **Judge**, **Referee**, **Queue Desk**, **Coordinator**, **Judge Advisor**, **Marketing**, and a public **Live Board**.
- **Floor Queue Management:** Track real-time team interview statuses (`Requesting`, `On the way`, `Interviewing`, `Complete`) with panel assignment and status advancement controls.
- **Big-Screen Live Board:** Public pit status display modal showing current team interview progress at a glance.
- **Event Format Configuration:** Switch between **VEX IQ** and **V5RC** (Standard or Blended award structures).
- **Teams & Language Filtering:** Search teams by number or name, filter by interview language (`EN`, `TH`, `Both`), and review flagged teams.
- **Judge Panels & Conflicts:** Assign judges to panels (`A.Alpha` – `H.Hotel`), add new judges, and track declared judge-team conflicts of interest.
- **Referee Conduct Flags:** Log and view match conduct flags (`DQ`, `Minor`, `Warning`, `Good`) visible only to judges and advisors.
- **CSV Team Import & Award Deliberations:** Bulk-import teams via CSV format and review Excellence & Design finalist rankings.
- **Dark / Light Mode:** Built-in theme toggle for different pit and venue lighting conditions.

---

## Default Access Codes

| Role              | Default Code       |
| :---------------- | :----------------- |
| **Team Portal**   | `TEAM2026`         |
| **Judge**         | `JUDGE26`          |
| **Referee**       | `REF26`            |
| **Queue Desk**    | `QUEUE26`          |
| **Coordinator**   | `COORD26`          |
| **Judge Advisor** | `JAADMIN26`        |
| **Marketing**     | `MEDIA26`          |
| **Live Board**    | _No code required_ |

---

## Project Structure

```text
Judge_Queue/
├── index.html      # Main application layout and role views
├── styles.css      # Styling, responsive layout, and dark/light theme variables
├── app.js          # Compiled JavaScript application logic and state management
├── app.ts          # TypeScript source code
└── README.md       # Project documentation
```

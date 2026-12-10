# TechOf Scholar LMS (frontend, no server)
React + Vite + Tailwind + React Router + Recharts + Lucide. Data: `public/data/*.json`, saved in localStorage.
Run: `npm install` then `npm run dev`. Login: any testing account on the login page, password `Demo@123`.
Backend later: replace the methods in `src/Components/services/dataStore.js` with API calls. Search `NB:` for every AI placeholder.
Structure: `Components/{constants,context,hooks,layout,services,Shared,utils}` and `Pages/{Login,modules/<feature>}`.

## Pages (all roles share one registry in `Pages/modules/routes.jsx`)
Home (public), Login, Scholar Desk, Showcase, Classroom (drip schedule), Live, Doubt Desk, Exam Hub, Assignments, Circle, Studio, Insights, Control, Scholar AI, Settings, notification bell, mobile bottom bar with More menu.

## v3 additions
Public site `/` and `/course/:id` (Bangla default, EN toggle), sequential classes with protected video, class Q and A, assignments with countdown, exam anti-cheat (auto-submit), question bank, Roles and Website editor (Super Admin), Business (Accounts, HR, CRM).

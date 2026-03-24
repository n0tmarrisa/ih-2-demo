# Investigation Hub 2.0 — Demo Prototype

## What This Project Is

This is the Investigation Hub 2.0 demo prototype, originally built in Figma Make and exported as a Vite + React + Tailwind 4 project. It's a clickable prototype of SymphonyAI's financial crime investigation platform.

You are acting as a **UI design tool** for this project. When the user prompts you, they are asking you to modify screens, add components, restructure layouts, and build new features — exactly like prompting Figma Make. You edit the actual source files, and the user sees changes via hot reload at localhost:5173.

## How to Behave

1. **Edit existing files in place.** Don't create new files unless building a genuinely new screen or component. The project structure is already established.

2. **Use the existing design system.** The project uses shadcn/ui components in `src/app/components/ui/`. Always import from there. Never write raw HTML when a component exists:
   - Buttons → `import { Button } from "./ui/button"` (variants: default, destructive, outline, secondary, ghost, link)
   - Badges → `import { Badge } from "./ui/badge"` (variants: default, secondary, destructive, outline)  
   - Cards → `import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "./ui/card"`
   - Tables → `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table"`
   - Inputs → `import { Input } from "./ui/input"`
   - Dialogs → `import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog"`
   - Tabs → `import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"`
   - Tooltips → `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip"`
   - Separator → `import { Separator } from "./ui/separator"`
   - Select → `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select"`
   - ScrollArea → `import { ScrollArea } from "./ui/scroll-area"`
   - Skeleton → `import { Skeleton } from "./ui/skeleton"`

3. **Use Tailwind classes, not inline styles.** This project uses Tailwind 4 with the `@tailwindcss/vite` plugin. Use utility classes. Reference CSS variables from `src/styles/theme.css` when needed.

4. **Use the project's icon system.** Icons come from `lucide-react` (imported as `import { IconName } from "lucide-react"`). SVG path data for custom icons is stored in `src/imports/svg-*.ts` files.

5. **Use recharts for charts.** The project already uses recharts for data visualization. Import from `recharts`.

6. **Use react-dnd for drag and drop.** The Detection Inbox uses `react-dnd` with `HTML5Backend`. Follow the existing pattern in `DetectionInboxContent.tsx`.

7. **Use motion for animations.** The project includes the `motion` library (Framer Motion). Use it for transitions and micro-interactions.

## Design Tokens

The project's visual language (from `src/styles/theme.css` + observed patterns):

**Colors:**
- Primary blue: `#0074e8` (brand, links, active states, primary buttons)
- Hover blue: `#005bb5`
- Light blue bg: `#e6f7ff`
- Text primary: `#25282e`
- Text secondary: `#656c78`
- Text muted: `#9ca3af`
- Border: `#e7ecf1`
- Background: `#f0f4f8`
- Surface: `white`
- Critical/Red: `#dc2626` (high risk, critical findings, destructive)
- Warning/Orange: `#ea580c` (high risk)
- Warning/Amber: `#f59e0b` (medium risk, warnings)
- Success/Green: `#22c55e` / `#16a34a` (clear, active, mitigating)
- Purple: `#7c3aed` (cases, AI features)
- AI gradient: `linear-gradient(to right, #0074E8, #A933FB)` (Copilot, AI-generated content)

**Typography:**
- Font family: `Inter, sans-serif` (loaded via Google Fonts)
- Use Tailwind text sizing: `text-xs` (12px), `text-sm` (14px), `text-base` (16px), `text-lg` (18px)
- Font weights: `font-normal` (400), `font-semibold` (600), `font-bold` (700)

**Spacing:**
- Standard padding: `p-[24px]` for content areas, `p-[16px]` for cards, `p-[12px]` for compact areas
- Standard gaps: `gap-[8px]`, `gap-[12px]`, `gap-[16px]`
- Border radius: `rounded-[3px]` (buttons), `rounded-[6px]` (cards), `rounded-[8px]` (containers)

**Component Patterns:**
- Section headers: `font-semibold text-[14px] text-[#25282e]`
- Status badges: pill-shaped (`rounded-[27px]`), background + text color per status
- Risk scores: colored by severity, format `{score} / 100`
- AI-generated content: gradient border or gradient background (blue → purple)
- Cards: white background, `border border-[#e7ecf1]`, `rounded-[6px]`, `p-[20px]`
- Tables: `bg-[#f9fafb]` header rows, `border-b border-[#e7ecf1]` row separators

## Application Architecture

**State management:** All view state lives in `App.tsx`:
- `activeView` — which screen is showing
- `activeSubject` — the current subject (null when at top level)
- `activeInvestigation` — the current investigation (null when at subject level)
- `copilotOpen` / `copilotTab` — Copilot panel state

**Navigation model (three tiers):**
1. **Top level** (no subject): Home, Search, Queue
2. **Subject level** (subject selected, no investigation): Detection Inbox, Subject Details, Relationships, Outputs, Content, Disclosure History, Audit Trail
3. **Investigation level** (inside an investigation): Risk, Evidence Board, Relationships, Transactions, Web Research, Content, Narrative, Audit Trail

**Screen components** receive these props from App.tsx:
- `subject: ActiveSubject | null`
- `activeInvestigation: ActiveInvestigation | null`  
- `onOpenInvestigation: (inv, startView?) => void`
- `onOpenSubject: (subject) => void`

**Sidebar** adapts its nav items based on which tier you're at.
**Header** shows breadcrumbs + subject context bar + tab bars based on tier.

## Domain Context

This is a financial crime investigation platform. Key domain concepts:

- **Subject**: A person or entity being investigated (customer, payment, connected party)
- **Detection**: A suspicious activity flag from a detection engine (AML, KYC, Screening, Payment Fraud)
- **Investigation**: A workflow-driven parcel of work on a subject, with actions and decision outcomes
- **Case**: Links multiple subjects/detections for collective investigation
- **Evidence Board**: Unified view of all evidence for an investigation (replaces the old per-screen model)
- **Narrative**: AI-generated SAR (Suspicious Activity Report) document
- **Copilot**: AI assistant integrated across screens
- **Make Decision**: The culmination of an investigation — outcome (TP/FP), refined outcome, rationale

Reference documentation for the full 1.0 product and 2.0 vision is available in the Claude Project knowledge base (investigation-hub-reference-v2.md, ih-missing-journeys-competitive.md, 02-investigator-journeys.html).

## File Editing Rules

1. **Never touch `src/app/components/ui/`** — these are the design system. Use them, don't modify them.
2. **Never touch `src/imports/svg-*.ts`** — these are generated SVG path data.
3. **Safe to edit:** Any file in `src/app/components/` (the screen components), `App.tsx`, styles.
4. **Safe to create:** New screen components in `src/app/components/`, new shared components.
5. **When creating a new screen:** Follow the pattern of existing screens. Export a named function component. Wire it into `App.tsx`'s `renderContent()` switch and add it to the `ActiveView` type.
6. **Keep mock data at the top of each file.** Don't create separate data files. This is a prototype — data is co-located with the component that uses it.

## Commands

```bash
npm run dev     # Start dev server (localhost:5173)
npm run build   # Production build (checks for type/import errors)
```
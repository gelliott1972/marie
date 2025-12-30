# Marie Life Coach App - Implementation Plan

## Immediate Task: Web Mockup Demo

### Step 1: Git Setup
```bash
git init
git remote add origin git@github.com:gelliott1972/marie.git
git add .
git commit -m "Initial commit: project setup and planning docs"
git branch -M main
git push -u origin main
```

### Step 2: Create React Web App with MUI
```bash
npx create-react-app marie-app
cd marie-app
npm install @mui/material @mui/icons-material @emotion/react @emotion/styled
```

### Step 3: Build Mockup Pages

**Design Style:** Minimalist AirBnB-inspired
- Clean white backgrounds
- Generous whitespace
- Soft shadows, rounded corners
- Coral/pink accent color (#FF5A5F)
- Simple typography (system fonts)
- Card-based layouts

**Pages to Create:**

1. **Dashboard (Home)**
   - Greeting: "Good morning, Marie"
   - Today's focus card with primary action
   - Progress rings for active goals
   - Quick action buttons

2. **Goals List**
   - Card grid of 2026 goals
   - Each card shows: title, category icon, progress %
   - FAB to add new goal

3. **Goal Detail**
   - Goal title and description
   - Progress visualization
   - List of actionable tasks (checkboxes)
   - "Next action" highlight

4. **Add/Edit Goal**
   - Simple form: title, category, target date
   - Break into tasks section

### Step 4: Project Structure
```
marie-app/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # App shell with nav
│   │   ├── GoalCard.jsx        # Reusable goal card
│   │   ├── ProgressRing.jsx    # Circular progress
│   │   └── ActionItem.jsx      # Task checkbox item
│   ├── pages/
│   │   ├── Dashboard.jsx       # Home screen
│   │   ├── Goals.jsx           # Goals list
│   │   ├── GoalDetail.jsx      # Single goal view
│   │   └── GoalForm.jsx        # Add/edit goal
│   ├── theme/
│   │   └── theme.js            # MUI theme (AirBnB colors)
│   ├── data/
│   │   └── mockData.js         # Sample goals for demo
│   ├── App.jsx                 # Router setup
│   └── index.js
└── package.json
```

### Step 5: Run Locally
```bash
npm start
```
Opens at http://localhost:3000

---

## Files to Create

| File | Purpose |
|------|---------|
| `src/theme/theme.js` | MUI theme with AirBnB-style colors |
| `src/data/mockData.js` | Sample goals and tasks |
| `src/components/Layout.jsx` | App shell with bottom nav |
| `src/components/GoalCard.jsx` | Goal card component |
| `src/components/ProgressRing.jsx` | Circular progress indicator |
| `src/components/ActionItem.jsx` | Checkbox task item |
| `src/pages/Dashboard.jsx` | Home screen |
| `src/pages/Goals.jsx` | Goals list page |
| `src/pages/GoalDetail.jsx` | Goal detail page |
| `src/pages/GoalForm.jsx` | Add/edit goal form |
| `src/App.jsx` | Main app with routing |

---

## Execution Order

1. Initialize git repo and push initial commit
2. Create React app with MUI dependencies
3. Set up theme and mock data
4. Build reusable components
5. Build pages
6. Wire up routing
7. Test locally
8. Commit and push

---

## Later: Mobile App
Once mockup is approved, convert to React Native + Expo for actual mobile deployment (original plan phases 1-5).

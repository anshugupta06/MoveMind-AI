# MoveMind AI - Visual Guide

## 🎨 User Journey Visualization

### Step 1: Landing & Authentication
```
┌─────────────────────────────────────────┐
│          Welcome to MoveMind AI         │
│      Smart Relocation Guide with AI     │
│                                         │
│         [Sign Up] [Sign In]             │
│    or continue with [Google OAuth]      │
└─────────────────────────────────────────┘
```

---

### Step 2: Input Form
```
┌─────────────────────────────────────────────────────┐
│  📍 Cities                                           │
│  Current City: [Delhi ▼]                            │
│  Destination: [Bangalore ▼]                         │
│  Workplace: [Electronic City ▼]                     │
├─────────────────────────────────────────────────────┤
│  💰 Budget                                           │
│  Total Budget: [₹50000]  Rent: [₹25000]            │
├─────────────────────────────────────────────────────┤
│  🏠 Housing Preferences                              │
│  BHK: [2BHK ▼]  Furnished: [semi ▼]  Size: [2]     │
├─────────────────────────────────────────────────────┤
│  📍 Location Preferences                             │
│  Max Commute: [35] min  Radius: [2] km             │
│  Days until move: [21]                              │
├─────────────────────────────────────────────────────┤
│  🚇 Transport & Preferences                          │
│  ☑ Bus  ☑ Metro  ☐ Driving  ☐ Two-wheeler         │
│                                                      │
│  Lifestyle: [Safe] [Walkable] [Near metro]          │
├─────────────────────────────────────────────────────┤
│  🏥 Required Facilities                              │
│  ☑ Hospital  ☑ Pharmacy  ☑ Supermarket             │
│  ☑ School    ☑ Park                                 │
├─────────────────────────────────────────────────────┤
│           [Generate My Relocation Plan →]           │
└─────────────────────────────────────────────────────┘
```

---

### Step 3: Agent Progress (Real-time)
```
┌─────────────────────────────────────────────────────┐
│          🤖 AI Agents Working                        │
│       3/5 agents complete · 1m 23s elapsed          │
│  ████████████████████████████░░░░░ 60%              │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 🏠 Housing Agent                            ✓ Complete│
│    ✓ Analyzing neighborhoods                        │
│    ✓ Filtering by BHK and budget                    │
│    ✓ Checking proximity to workplace                │
│    ✓ Evaluating safety and lifestyle fit            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 🚇 Commute Agent                            ✓ Complete│
│    ✓ Mapping transport options                      │
│    ✓ Calculating commute times                      │
│    ✓ Analyzing traffic patterns                     │
│    ✓ Recommending optimal routes                    │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 💰 Budget Agent                             ⚡ Active │
│    ✓ Validating rent against budget                 │
│    ✓ Estimating monthly expenses                    │
│    ⚡ Calculating cost of living                     │
│    ⏳ Checking financial constraints                 │
│    ████████░░░░░░░ 50%                              │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 🏥 Services Agent                          ⏳ Pending│
│    ⏳ Locating hospitals and pharmacies              │
│    ⏳ Finding schools and parks                      │
│    ⏳ Mapping supermarkets and banks                 │
│    ⏳ Checking facility availability                 │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 📦 Moving Agent                            ⏳ Pending│
│    ⏳ Creating timeline based on move date           │
│    ⏳ Generating packing checklist                   │
│    ⏳ Planning logistics and transport               │
│    ⏳ Preparing move-in essentials                   │
└─────────────────────────────────────────────────────┘
```

---

### Step 4: Dashboard (Results)
```
┌─────────────────────────────────────────────────────┐
│          Your Relocation Plan                        │
│  Delhi → Bangalore · ₹50,000/mo · Electronic City   │
│                                                      │
│  [0] Replan   [✓] Satisfied   [5] Agents   [RAG]   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  ⚡ How Your Preferences Shaped This Plan            │
│                                                      │
│  🏠 Housing Preferences (Blue)                       │
│    ✓ Filtered for 2BHK semi-furnished properties    │
│    ✓ Budget capped at ₹25,000/month                 │
│    ✓ Household size: 2 people                       │
│                                                      │
│  🚇 Commute Preferences (Green)                      │
│    ✓ Max commute time: 35 minutes to Electronic     │
│       City                                           │
│    ✓ Preferred transport: Metro, Bus                │
│    ✓ Routes optimized for your transport choices    │
│                                                      │
│  📍 Location Preferences (Purple)                    │
│    ✓ Facility search radius: 2 km                   │
│    ✓ Lifestyle match: Safe, Walkable, Near metro    │
│    ✓ Moving in 21 days                              │
│                                                      │
│  🏥 Required Facilities (Red)                        │
│    ✓ Hospital  ✓ Pharmacy  ✓ Supermarket           │
│    ✓ School    ✓ Park                               │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│  Tabs: [Full Plan] [Housing] [Commute] [Budget]    │
│        [Services] [Moving]                           │
│                                                      │
│  Content Area (Markdown rendered):                   │
│  ════════════════════════════════════════════        │
│  ## Recommended Locality: HSR Layout                 │
│                                                      │
│  ### Why This Location?                              │
│  - **Rent**: ₹22,000/month for 2BHK                 │
│  - **Commute**: 28 minutes to Electronic City       │
│    via Metro (Blue Line → Purple Line)              │
│  - **Safety**: Well-lit streets, 24/7 security       │
│  - **Walkability**: Wide footpaths, parks           │
│  - **Metro**: 500m to HSR Layout Metro              │
│                                                      │
│  ### Facilities Nearby                               │
│  - Hospital: Columbia Asia (1.2 km)                  │
│  - Pharmacy: Apollo Pharmacy (800m)                  │
│  - Supermarket: More Megastore (600m)               │
│  - School: Delhi Public School (1.5 km)             │
│  - Park: HSR Park (400m)                            │
└─────────────────────────────────────────────────────┘
```

---

### Step 5: Evaluation (REALM-Bench)
```
┌─────────────────────────────────────────────────────┐
│       REALM-Bench Comparative Study                  │
│  Single LLM vs Multi-Agent vs Full System           │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│          🏆 Best Performing Approach                 │
│      Multi-Agent + RAG + Replan                      │
│          Score: 8.6/10                               │
└─────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────┐
│  Single LLM            4.2/10                 │
│  ════════░░░░░░░░░░                          │
│  · Planning Quality: 4/10                     │
│  · Coordination: N/A                          │
│  · Adaptation: 2/10                           │
│  · Resource Mgmt: 5/10                        │
│  · Constraint Sat.: 4/10                      │
└───────────────────────────────────────────────┘

┌───────────────────────────────────────────────┐
│  Multi-Agent           6.8/10                 │
│  ══════════════░░░░░░                        │
│  · Planning Quality: 7/10                     │
│  · Coordination: 8/10                         │
│  · Adaptation: 4/10                           │
│  · Resource Mgmt: 7/10                        │
│  · Constraint Sat.: 7/10                      │
└───────────────────────────────────────────────┘

┌───────────────────────────────────────────────┐
│  Full System ★         8.6/10                 │
│  ══════════════════░░                        │
│  · Planning Quality: 9/10                     │
│  · Coordination: 9/10                         │
│  · Adaptation: 9/10                           │
│  · Resource Mgmt: 8/10                        │
│  · Constraint Sat.: 9/10                      │
└───────────────────────────────────────────────┘

Tabs: [Overview] [Charts] [Table] [Plans] [Reasoning]
```

---

## 🎨 Component Hierarchy

```
App
├── AuthContext (Global)
├── Navbar
│   ├── Logo
│   ├── Nav Links
│   └── User Dropdown
│
├── Routes
    ├── Home (Public)
    ├── Login (Public)
    ├── Signup (Public)
    │
    ├── Plan (Protected)
    │   ├── InputForm
    │   │   ├── CitySelect
    │   │   ├── WorkplaceSelect
    │   │   ├── Form Sections
    │   │   └── Submit Button
    │   │
    │   └── AgentProgress (Conditional)
    │       ├── User Context Card
    │       ├── Progress Bar
    │       ├── 5 Agent Cards
    │       └── Synthesis State
    │
    ├── Dashboard (Protected)
    │   ├── Header + Stats
    │   ├── PreferenceInfluenceCard
    │   ├── Replan Trace
    │   ├── Tab Navigation
    │   └── Content (Markdown)
    │
    ├── Evaluation (Protected)
    │   ├── Winner Banner
    │   ├── Score Cards
    │   ├── Tab Navigation
    │   │   ├── Overview
    │   │   │   └── ApproachComparison
    │   │   │       ├── Feature Matrix
    │   │   │       ├── 3 Approach Cards
    │   │   │       └── Differentiators
    │   │   ├── Charts (Recharts)
    │   │   ├── Table
    │   │   ├── Plans
    │   │   └── Reasoning
    │   └── Trigger Panel
    │
    └── Case Study (Protected)
        ├── Section Navigation
        └── 5 Sections
            ├── Overview
            ├── Problem
            ├── Approaches (ApproachComparison)
            ├── Architecture
            └── Evaluation
```

---

## 🎨 Color Palette

### Primary Colors
```
Blue     #3b82f6  ████  Housing, Primary actions
Green    #10b981  ████  Commute, Success states
Yellow   #f59e0b  ████  Budget, Warnings
Purple   #8b5cf6  ████  Services, Premium
Orange   #f97316  ████  Moving, Important info
Indigo   #6366f1  ████  System, Synthesis
```

### Semantic Colors
```
Success  #22c55e  ████  Completed tasks
Warning  #f59e0b  ████  Partial completion
Error    #ef4444  ████  Failures, constraints
Info     #3b82f6  ████  Information, tips
```

### Neutral Colors
```
Gray-50  #f9fafb  ████  Backgrounds
Gray-100 #f3f4f6  ████  Hover states
Gray-200 #e5e7eb  ████  Borders
Gray-500 #6b7280  ████  Secondary text
Gray-900 #111827  ████  Primary text
```

---

## 🎨 Icon System

### Navigation Icons
```
Home          🏠  Home page
MapPin        📍  Dashboard
BarChart      📊  Evaluation
FlaskConical  🧪  Case Study
```

### Agent Icons
```
Home          🏠  Housing Agent
Bus           🚇  Commute Agent
IndianRupee   💰  Budget Agent
Hospital      🏥  Services Agent
Package       📦  Moving Agent
```

### Status Icons
```
CheckCircle   ✓   Completed
Loader        ⚡  In Progress
Clock         ⏳  Pending
AlertCircle   ⚠   Warning
XCircle       ❌  Error
```

### Action Icons
```
ArrowRight    →   Submit, Next
ArrowLeft     ←   Back, Previous
RefreshCw     🔄  Rerun, Refresh
Download      ⬇   Export
Info          ℹ   Information
```

---

## 🎨 Typography Scale

```
Hero       text-4xl    36px   font-bold
H1         text-3xl    30px   font-bold
H2         text-2xl    24px   font-bold
H3         text-xl     20px   font-semibold
H4         text-lg     18px   font-semibold
Body       text-base   16px   font-normal
Small      text-sm     14px   font-normal
XSmall     text-xs     12px   font-normal
```

---

## 🎨 Spacing System

```
xs     4px    gap-1    p-1    m-1
sm     8px    gap-2    p-2    m-2
md     16px   gap-4    p-4    m-4
lg     24px   gap-6    p-6    m-6
xl     32px   gap-8    p-8    m-8
2xl    48px   gap-12   p-12   m-12
```

---

## 🎨 Component Patterns

### Card
```css
className="
  bg-white
  border border-gray-200
  rounded-xl
  p-6
  shadow-sm
  hover:shadow-md
  transition-shadow
"
```

### Button Primary
```css
className="
  bg-blue-600
  hover:bg-blue-700
  text-white
  font-semibold
  px-6 py-3
  rounded-xl
  shadow-sm
  transition-colors
"
```

### Button Secondary
```css
className="
  bg-white
  border border-gray-200
  hover:border-gray-300
  text-gray-700
  font-semibold
  px-6 py-3
  rounded-xl
  transition-colors
"
```

### Input Field
```css
className="
  w-full
  px-4 py-3
  border border-gray-200
  rounded-xl
  focus:outline-none
  focus:ring-2
  focus:ring-blue-500
  focus:border-transparent
  transition-all
"
```

---

## 🎨 Animation Patterns

### Progress Bar
```css
style={{ width: `${progress}%` }}
className="
  h-full
  bg-blue-600
  rounded-full
  transition-all
  duration-500
  ease-out
"
```

### Fade In
```css
className="
  opacity-0
  animate-fade-in
"

/* In Tailwind config */
animation: {
  'fade-in': 'fadeIn 0.3s ease-in forwards'
}
```

### Pulse
```css
className="
  animate-pulse
"
/* Built-in Tailwind animation */
```

### Spin
```css
className="
  animate-spin
"
/* For loading spinners */
```

---

## 🎨 Responsive Breakpoints

```
Mobile     sm:   640px   Phone (default)
Tablet     md:   768px   iPad, small tablets
Desktop    lg:   1024px  Laptop, desktop
Wide       xl:   1280px  Large desktop
Ultra      2xl:  1536px  Ultra-wide
```

### Example Usage
```jsx
<div className="
  grid
  grid-cols-1       // Mobile: 1 column
  md:grid-cols-2    // Tablet: 2 columns
  lg:grid-cols-3    // Desktop: 3 columns
  gap-4
">
```

---

## 🎨 Layout Patterns

### Container
```jsx
<div className="
  max-w-6xl       // Max width
  mx-auto         // Center horizontally
  px-4            // Padding on sides
  py-8            // Padding top/bottom
">
```

### Section
```jsx
<section className="
  space-y-6       // Vertical spacing between children
">
```

### Grid
```jsx
<div className="
  grid
  grid-cols-1 md:grid-cols-2 lg:grid-cols-3
  gap-6
">
```

### Flex
```jsx
<div className="
  flex
  items-center     // Vertical center
  justify-between  // Space between
  gap-4
">
```

---

## 🎨 Visual States

### Default
```
Border: gray-200
Background: white
Text: gray-900
```

### Hover
```
Border: gray-300
Background: gray-50
Text: gray-900
Cursor: pointer
```

### Active
```
Border: blue-500
Background: blue-50
Text: blue-700
Shadow: ring-2 ring-blue-500
```

### Disabled
```
Border: gray-200
Background: gray-100
Text: gray-400
Cursor: not-allowed
Opacity: 0.6
```

### Error
```
Border: red-500
Background: red-50
Text: red-700
```

---

## 🎨 Data Visualization

### Radar Chart
```jsx
<RadarChart data={radarData}>
  <PolarGrid />
  <PolarAngleAxis dataKey="parameter" />
  <Radar name="Approach1" dataKey="score" 
    stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
</RadarChart>
```

### Bar Chart
```jsx
<BarChart data={barData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis domain={[0, 10]} />
  <Tooltip />
  <Bar dataKey="score" fill="#3b82f6" radius={[8,8,0,0]} />
</BarChart>
```

---

**Visual Guide Complete!** 🎨

This guide shows the complete visual design system of MoveMind AI, from user journey to component patterns.

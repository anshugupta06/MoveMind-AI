# Testing the Evaluation Page

## Quick Test Guide

### Method 1: Generate a Plan First (Recommended)

1. **Start Backend**
   ```bash
   cd movemind-ai/backend
   python main.py
   ```

2. **Start Frontend**
   ```bash
   cd movemind-ai/frontend
   npm run dev
   ```

3. **Generate a Plan**
   - Go to http://localhost:5173/plan
   - Fill out the form:
     - Current City: Delhi
     - Destination: Bangalore
     - Workplace: Electronic City
     - Total Budget: ₹50,000
     - Rent Budget: ₹25,000
     - Fill other fields
   - Click "Generate My Relocation Plan"
   - Wait for agents to complete
   - You'll be redirected to Dashboard

4. **Run Evaluation**
   - Click "REALM-Bench Evaluation" button in navbar
   - Or go to http://localhost:5173/compare
   - Click "Run REALM-Bench Evaluation"
   - Wait ~15-30 seconds
   - See charts! ✅

---

### Method 2: Inject Test Data (Quick Testing)

If you just want to test the evaluation page quickly:

1. Open browser console (F12)
2. Paste this code:

```javascript
// Sample user input
const testInput = {
  current_city: "Delhi",
  destination_city: "Bangalore",
  workplace_or_college: "Electronic City",
  total_monthly_budget: 50000,
  approx_rent_budget: 25000,
  max_commute_minutes: 35,
  facility_search_radius: 2,
  household_size: 2,
  days_until_move: 21,
  transport_preferences: ["metro", "bus"],
  lifestyle_preferences: ["safe neighbourhood", "walkable"],
  required_facilities: ["hospital", "pharmacy", "supermarket"],
  bhk_preference: "2BHK",
  furnished_preference: "semi-furnished"
};

// Save to sessionStorage
sessionStorage.setItem('user_input', JSON.stringify(testInput));

// Reload page
window.location.reload();
```

3. Now you can run the evaluation without generating a full plan!

---

## What You Should See

### Before Running Evaluation:
```
┌─────────────────────────────────────────┐
│  📊 Run the Comparative Evaluation      │
│                                         │
│  Runs 3 AI pipelines on your           │
│  Delhi → Bangalore scenario and         │
│  scores each on 5 REALM-Bench params   │
│                                         │
│  [▶ Run REALM-Bench Evaluation]        │
└─────────────────────────────────────────┘
```

### During Evaluation:
```
┌─────────────────────────────────────────┐
│  [⟳ Running 3 Pipelines...]            │
│                                         │
│  🔵 Pipeline 1: Single LLM...          │
│  🟣 Pipeline 2: Multi-Agent (no RAG)...│
│  🔷 Pipeline 3: Full System...         │
│  📊 Scoring all 3...                   │
└─────────────────────────────────────────┘
```

### After Evaluation:
```
┌─────────────────────────────────────────┐
│  🏆 Best Performing Approach            │
│  Multi-Agent + RAG + Dynamic Replanning │
│  Score: 8.8/10                          │
│  [🔄 Re-run]                            │
└─────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┐
│ Single LLM   │ Multi-Agent  │ Full System  │
│ 4.2/10       │ 6.8/10       │ 8.8/10 ⭐    │
│              │              │              │
│ Planning: 5  │ Planning: 7  │ Planning: 9  │
│ Coord: 4     │ Coord: 8     │ Coord: 9     │
│ Adapt: 3     │ Adapt: 5     │ Adapt: 9     │
│ Resource: 5  │ Resource: 7  │ Resource: 8  │
│ Constraint: 4│ Constraint: 7│ Constraint: 9│
└──────────────┴──────────────┴──────────────┘

[Tabs: Overview | Charts | Table | Plans | Reasoning]
```

---

## Troubleshooting

### Issue: Page is blank / white screen

**Check 1: User Input**
```javascript
// In browser console
console.log(sessionStorage.getItem('user_input'))
// Should show JSON string with plan data
```

**Fix:**
- Go to /plan and generate a plan first
- Or use Method 2 to inject test data

---

### Issue: "No Plan Data Found" message

**Cause:** No user_input in sessionStorage

**Fix:**
1. Click "Go to Plan Page →" button
2. Fill form and generate plan
3. Come back to /compare

---

### Issue: Evaluation button does nothing

**Check Backend:**
```bash
# Terminal should show:
INFO:     127.0.0.1:XXXXX - "POST /api/evaluate/export HTTP/1.1" 200 OK
```

**Check Browser Console:**
- Look for errors in Network tab
- Check if POST request to /api/evaluate/export is sent
- Verify response status (should be 200)

**Fix:**
1. Ensure backend is running on port 8000
2. Clear browser cache (Ctrl+Shift+R)
3. Check backend logs for Python errors

---

### Issue: Charts not showing

**Check:**
```javascript
// In browser console after evaluation
console.log(sessionStorage.getItem('compare_result'))
// Should show JSON with radar_data, bar_data, etc.
```

**Fix:**
1. Verify Recharts is installed: `npm list recharts`
2. If missing: `npm install recharts`
3. Restart frontend dev server

---

## Expected Timeline

| Step | Time | What Happens |
|------|------|--------------|
| Click "Run Evaluation" | 0s | Button shows loading |
| Backend receives request | 0.1s | Console logs appear |
| Generate 3 plans | 10-15s | Mock plans created |
| Score 3 plans | 3-5s | Mock scores assigned |
| Return results | 0.1s | Frontend receives data |
| Render charts | 0.5s | Recharts renders |
| **Total** | **15-20s** | ✅ Done! |

---

## Verification Checklist

After evaluation completes, verify:
- [ ] Winner banner shows "Multi-Agent + RAG + Replan"
- [ ] Winner score is 8.8/10
- [ ] 3 score cards displayed (4.2, 6.8, 8.8)
- [ ] Tabs visible: Overview, Charts, Table, Plans, Reasoning
- [ ] Radar chart renders (pentagon shape)
- [ ] Bar chart shows 3 colored bars
- [ ] Grouped bars show per-parameter comparison
- [ ] Can switch between tabs
- [ ] Can click "Re-run" to run again
- [ ] Score table shows all 5 parameters + total
- [ ] Can view all 3 generated plans
- [ ] Reasoning shows justifications

---

## Sample API Response

The backend returns this structure:
```json
{
  "status": "success",
  "winner": "multi_agent_rag_replan",
  "scores": {
    "single_llm": {
      "approach": "single_llm",
      "planning_quality": 5,
      "coordination": 4,
      "adaptation": 3,
      "resource_management": 5,
      "constraint_satisfaction": 4,
      "total": 4.2,
      "reasoning": { ... }
    },
    "multi_agent": { ... },
    "multi_agent_rag_replan": { ... }
  },
  "radar_data": [
    {
      "parameter": "Planning Quality",
      "Single LLM": 5,
      "Multi-Agent": 7,
      "Full System": 9
    },
    ...
  ],
  "bar_data": [
    {"name": "Single LLM", "score": 4.2, "color": "#f97316"},
    {"name": "Multi-Agent", "score": 6.8, "color": "#8b5cf6"},
    {"name": "Full System", "score": 8.8, "color": "#3b82f6"}
  ],
  "plans": {
    "single_llm": "# Plan content...",
    "multi_agent": "# Plan content...",
    "multi_agent_rag_replan": "# Plan content..."
  }
}
```

---

## Success Criteria

✅ **Page loads** without blank screen
✅ **Button appears** when no results yet
✅ **Can run evaluation** by clicking button
✅ **Loading state** shows during execution
✅ **Results display** with winner banner
✅ **Charts render** correctly (radar, bars)
✅ **All tabs work** (Overview, Charts, Table, Plans, Reasoning)
✅ **Can re-run** evaluation
✅ **Responsive** on mobile/tablet/desktop

---

**Ready to test!** Follow Method 1 for full flow or Method 2 for quick testing.

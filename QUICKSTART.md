# MoveMind AI - Quick Start Guide

## 🚀 Get Running in 5 Minutes

### Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend directory
cd movemind-ai/backend

# Install Python dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=sk-...

# Run the backend server
python main.py
```

✅ Backend should now be running on **http://localhost:8000**

---

### Step 2: Frontend Setup (2 minutes)

Open a **new terminal** and:

```bash
# Navigate to frontend directory
cd movemind-ai/frontend

# Install Node dependencies
npm install

# Run the development server
npm run dev
```

✅ Frontend should now be running on **http://localhost:5173**

---

### Step 3: First Run (1 minute)

1. **Open browser** to http://localhost:5173
2. **Sign up** with email/password (or use Google OAuth if configured)
3. **Fill the form** with your relocation preferences:
   - Current city: Delhi
   - Destination: Bangalore
   - Workplace: Electronic City
   - Budget: ₹50,000/month
   - Max Rent: ₹25,000/month
   - Commute: 35 minutes
   - etc.
4. **Watch the 5 AI agents** work in real-time
5. **View your personalized plan** on the dashboard

---

## 📋 What You'll See

### 1. Real-time Agent Progress 🤖
Watch 5 specialized agents work:
- 🏠 **Housing Agent** - Finding localities
- 🚇 **Commute Agent** - Calculating routes
- 💰 **Budget Agent** - Validating finances
- 🏥 **Services Agent** - Mapping facilities
- 📦 **Moving Agent** - Creating checklist

Each agent shows 4 subtasks with live progress!

### 2. Personalized Dashboard 📊
See how your preferences shaped the plan:
- Housing filtered by your BHK and budget
- Commute optimized for your transport choice
- Facilities within your search radius
- Lifestyle preferences matched

### 3. REALM-Bench Evaluation 📈
Compare 3 AI approaches:
- Single LLM (baseline)
- Multi-Agent (without RAG)
- MoveMind AI (full system) ⭐

With radar charts, bar charts, and score tables!

---

## 🎯 Test Scenarios

### Scenario 1: Tech Professional
```
Current: Delhi
Destination: Bangalore
Workplace: Electronic City
Budget: ₹60,000/mo
Rent: ₹30,000/mo
Commute: 40 min
Transport: Metro, Bus
Lifestyle: Quiet, Safe neighbourhood
Facilities: Hospital, Gym, Supermarket
```

### Scenario 2: Student
```
Current: Mumbai
Destination: Pune
Workplace: Hinjewadi
Budget: ₹30,000/mo
Rent: ₹15,000/mo
Commute: 30 min
Transport: Bus, Two-wheeler
Lifestyle: Vibrant, Near metro
Facilities: Hospital, Pharmacy, Restaurant
```

### Scenario 3: Family
```
Current: Hyderabad
Destination: Chennai
Workplace: OMR
Budget: ₹80,000/mo
Rent: ₹40,000/mo
Household: 4 people
Commute: 35 min
Transport: Driving
Lifestyle: Family-friendly, Safe
Facilities: Hospital, School, Park, Supermarket
```

---

## 🔧 Troubleshooting

### Backend won't start
- **Check Python version**: `python --version` (need 3.10+)
- **Install requirements again**: `pip install -r requirements.txt --force-reinstall`
- **Check .env file**: Ensure OPENAI_API_KEY is set

### Frontend won't start
- **Check Node version**: `node --version` (need v18+)
- **Clear cache**: `rm -rf node_modules package-lock.json && npm install`
- **Check port**: Make sure 5173 is not in use

### CORS errors
- Ensure backend is running on port 8000
- Check CORS settings in `backend/main.py`

### No data returned
- Check if ChromaDB is initialized
- Verify OpenAI API key is valid
- Check backend logs for errors

---

## 📱 Browser Compatibility

✅ **Recommended**: Chrome, Firefox, Edge, Safari (latest versions)

---

## 🎓 Learning Path

1. **First**: Try creating a plan (5 min)
2. **Then**: Explore the Case Study page (10 min)
3. **Finally**: Run REALM-Bench evaluation (10 min)

Total time to understand the full system: **~25 minutes**

---

## 💡 Tips

### For Best Results
- Fill all preference fields (even optional ones)
- Select at least 3 transport modes
- Choose 5+ required facilities
- Set realistic budget and commute time

### For Demo/Presentation
1. Have backend + frontend running
2. Pre-fill form with test scenario
3. Show agent progress animation
4. Navigate through dashboard tabs
5. Run evaluation to show comparison

### For Development
- Use React DevTools for state inspection
- Check Network tab for API calls
- Monitor backend logs for errors
- Use browser console for frontend logs

---

## 🚀 Next Steps

After getting it running:

1. **Customize Agents**: Modify agent prompts in `backend/agents/`
2. **Add Data**: Populate ChromaDB with more localities in `backend/rag/ingest.py`
3. **Extend Evaluation**: Add more REALM-Bench parameters in `backend/evaluation/`
4. **Style It**: Customize Tailwind theme in `frontend/tailwind.config.js`

---

## 📚 Documentation

- **Full README**: `movemind-ai/README.md`
- **Enhancements**: `movemind-ai/ENHANCEMENTS.md`
- **Case Study**: Available in-app at `/case-study`

---

## 🆘 Need Help?

Common questions:

**Q: How long does plan generation take?**
A: ~30 seconds for agent execution + API calls

**Q: Can I modify my preferences after generation?**
A: Yes! Use the replan feature (coming soon) or start a new plan

**Q: How is the evaluation scored?**
A: LLM-as-judge scores each approach on 5 parameters (0-10 scale)

**Q: Is my data saved?**
A: Plans are saved in-memory. Use session storage for persistence across tabs.

---

## ✅ Verification Checklist

After setup, verify:
- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:5173
- [ ] Can sign up / login
- [ ] Form accepts input
- [ ] Agent progress shows
- [ ] Dashboard displays plan
- [ ] Evaluation page loads
- [ ] Case study page navigable

If all checked, you're ready to go! 🎉

---

**Happy Planning!** 🏠✨

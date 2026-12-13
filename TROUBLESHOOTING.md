# Troubleshooting Guide

## Common Issues & Solutions

### 1. Frontend Shows Blank Page After Agent Animation

**Symptoms:**
- Agent progress animation completes
- Page goes blank
- Console shows error: "Objects are not valid as a React child"

**Cause:**
- Error response from backend API is an object being rendered directly

**Solution:**
✅ Fixed! The error handling now properly extracts error messages.

**Steps to verify:**
1. Stop the frontend dev server (Ctrl+C)
2. Restart: `npm run dev`
3. Clear browser cache (Ctrl+Shift+R)
4. Try submitting the form again

---

### 2. API Call Returns 422 (Unprocessable Content)

**Symptoms:**
- `POST http://localhost:3000/api/relocate 422`
- Form submits but fails

**Cause:**
- Backend expects different field names/types than frontend sends

**Solution:**
✅ Fixed! Backend `UserInput` model updated to match new frontend fields.

**Updated Backend Fields:**
```python
class UserInput(BaseModel):
    # New fields
    max_commute_minutes: int
    facility_search_radius: float
    household_size: int
    days_until_move: int
    transport_preferences: List[str]
    lifestyle_preferences: List[str]
```

---

### 3. Backend Not Receiving Requests

**Symptoms:**
- API calls fail with network errors
- No logs in backend terminal

**Check:**
1. Backend is running: `http://localhost:8000`
2. Frontend proxy is configured correctly
3. CORS is enabled in backend

**Solution:**
```bash
# Backend terminal
cd movemind-ai/backend
python main.py
# Should show: "Uvicorn running on http://127.0.0.1:8000"

# Frontend terminal  
cd movemind-ai/frontend
npm run dev
# Should show: "Local: http://localhost:5173"
```

---

### 4. Missing Dependencies

**Symptoms:**
- Import errors
- Module not found

**Solution:**
```bash
# Backend
cd movemind-ai/backend
pip install -r requirements.txt --force-reinstall

# Frontend
cd movemind-ai/frontend
rm -rf node_modules package-lock.json
npm install
```

---

### 5. Port Already in Use

**Symptoms:**
- "Port 8000 is already in use"
- "Port 5173 is already in use"

**Solution:**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

Or change ports in:
- Backend: `main.py` (uvicorn.run port parameter)
- Frontend: `vite.config.js` (server.port)

---

### 6. Environment Variables Missing

**Symptoms:**
- OpenAI API errors
- Authentication errors

**Solution:**
```bash
# Create .env file
cd movemind-ai/backend
cp .env.example .env

# Edit .env and add:
OPENAI_API_KEY=sk-your-key-here
JWT_SECRET=your-secret-key
```

---

### 7. CORS Errors

**Symptoms:**
- "Access-Control-Allow-Origin" error in console
- API calls blocked

**Solution:**
Check `backend/main.py` CORS config:
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

### 8. React Router Warnings

**Symptoms:**
- Yellow warnings in console about "v7_startTransition"

**Solution:**
These are deprecation warnings for future React Router v7. They don't affect functionality.

To silence them, update `frontend/src/main.jsx`:
```jsx
<BrowserRouter future={{ v7_startTransition: true }}>
```

---

### 9. Session Storage Issues

**Symptoms:**
- Dashboard shows "No plan found"
- Data lost on refresh

**Check:**
```javascript
// In browser console
sessionStorage.getItem('plan_result')
sessionStorage.getItem('user_input')
```

**Solution:**
- Generate a new plan from the Plan page
- Don't manually clear session storage
- Check if browser is in incognito mode (limits storage)

---

### 10. Backend Agent Errors

**Symptoms:**
- API call succeeds but plan is incomplete
- Backend logs show errors

**Check:**
1. ChromaDB initialized: `backend/chroma_db/` exists
2. Agent files present: `backend/agents/*.py`
3. OpenAI API key valid

**Solution:**
```bash
# Re-initialize ChromaDB
cd movemind-ai/backend
python -c "from rag.ingest import ingest_data; ingest_data()"

# Test OpenAI connection
python -c "import openai; openai.api_key='your-key'; print('OK')"
```

---

## Debugging Tips

### Frontend Debugging
```javascript
// Add to components for debugging
console.log('Form State:', form)
console.log('Error:', error)
console.log('Loading:', loading)
```

### Backend Debugging
```python
# Add to routes
print("Received input:", user_input)
print("Processing state:", final_state)
```

### Network Debugging
1. Open DevTools (F12)
2. Go to Network tab
3. Filter by "Fetch/XHR"
4. Check request/response payloads

---

## Clean Restart Procedure

If nothing works, try a full clean restart:

```bash
# 1. Stop all servers (Ctrl+C in both terminals)

# 2. Clean frontend
cd movemind-ai/frontend
rm -rf node_modules .vite dist
npm install

# 3. Clean backend
cd ../backend
rm -rf __pycache__ **/__pycache__
pip install -r requirements.txt --force-reinstall

# 4. Clear browser cache
# Chrome: Ctrl+Shift+Delete > Clear cached images and files

# 5. Restart backend
cd backend
python main.py

# 6. Restart frontend (new terminal)
cd frontend
npm run dev

# 7. Open fresh browser tab
# http://localhost:5173
```

---

## Still Having Issues?

### Check Logs

**Backend logs** (terminal running python main.py):
- Look for errors, tracebacks
- Check API endpoint hits

**Frontend logs** (browser console):
- Look for red errors
- Check network tab for failed requests

### Common Log Errors

| Error | Cause | Fix |
|-------|-------|-----|
| `ModuleNotFoundError` | Missing Python package | `pip install <package>` |
| `Cannot find module` | Missing npm package | `npm install <package>` |
| `Connection refused` | Backend not running | Start backend |
| `401 Unauthorized` | No/invalid token | Login again |
| `422 Unprocessable` | Invalid request body | Check request payload |

---

## Getting Help

If issues persist:
1. Check the main README.md
2. Review QUICKSTART.md
3. Check backend/frontend logs
4. Test with minimal example
5. Create an issue with:
   - Error message
   - Steps to reproduce
   - Backend/frontend logs
   - Environment details

---

**Last Updated:** After implementing error handling improvements

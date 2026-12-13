# Google OAuth Setup Guide

## 🔐 Setting Up Google OAuth for MoveMind AI

This guide will help you set up Google Sign-In for both Login and Signup pages.

---

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **"Select a project"** → **"New Project"**
3. Name: `MoveMind AI`
4. Click **"Create"**

---

## Step 2: Enable Google Identity Services

1. In your project, go to **APIs & Services** → **Dashboard**
2. Click **"+ ENABLE APIS AND SERVICES"**
3. Search for **"Google Identity"** or **"Google+ API"**
4. Click **Enable**

---

## Step 3: Configure OAuth Consent Screen

1. Go to **APIs & Services** → **OAuth consent screen**
2. Choose **External** (unless you have a Google Workspace)
3. Click **Create**

### Fill in details:
- **App name**: MoveMind AI
- **User support email**: your-email@example.com
- **App logo**: (optional) Upload your logo
- **Application home page**: http://localhost:5173
- **Authorized domains**: localhost (for development)
- **Developer contact**: your-email@example.com

4. Click **Save and Continue**

### Scopes (Step 2):
- Click **Add or Remove Scopes**
- Select:
  - `.../auth/userinfo.email`
  - `.../auth/userinfo.profile`
- Click **Update** → **Save and Continue**

### Test users (Step 3):
- Add your test email addresses
- Click **Save and Continue**

---

## Step 4: Create OAuth Client ID

1. Go to **APIs & Services** → **Credentials**
2. Click **+ CREATE CREDENTIALS** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `MoveMind AI Web Client`

### Authorized JavaScript origins:
```
http://localhost:5173
http://localhost:3000
http://localhost:8000
```

### Authorized redirect URIs:
```
http://localhost:5173/login
http://localhost:5173/signup
```

5. Click **Create**
6. **Copy the Client ID** (looks like: `1234567890-abcd1234.apps.googleusercontent.com`)

---

## Step 5: Configure Frontend

### Create `.env` file:
```bash
cd movemind-ai/frontend
cp .env.example .env
```

### Edit `.env`:
```env
VITE_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE.apps.googleusercontent.com
```

Replace `YOUR_CLIENT_ID_HERE` with your actual Client ID from Step 4.

---

## Step 6: Test the Integration

### Start Backend:
```bash
cd movemind-ai/backend
python main.py
```

### Start Frontend:
```bash
cd movemind-ai/frontend
npm run dev
```

### Test Flow:
1. Open http://localhost:5173/login
2. Click **"Continue with Google"**
3. Google Sign-In popup should appear
4. Select your test account
5. You should be redirected to `/plan` page

---

## 🔧 Troubleshooting

### Issue: "Google Sign-In not loaded yet"

**Solution:**
- Clear browser cache
- Check if you have ad blockers (disable for localhost)
- Check browser console for errors
- Verify Client ID is correct in `.env`

---

### Issue: "redirect_uri_mismatch"

**Error Message:**
```
Error 400: redirect_uri_mismatch
The redirect URI in the request: http://localhost:5173
does not match the ones authorized for the OAuth client.
```

**Solution:**
1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Click on your OAuth Client
3. Add `http://localhost:5173` to **Authorized JavaScript origins**
4. Add `http://localhost:5173/login` to **Authorized redirect URIs**
5. Save and wait 5 minutes for changes to propagate

---

### Issue: Popup blocked

**Solution:**
- Allow popups for localhost in your browser
- Try clicking the button again
- Check browser popup blocker settings

---

### Issue: "idpiframe_initialization_failed"

**Cause:** Third-party cookies are blocked

**Solution:**
- Chrome: Settings → Privacy and security → Cookies → Allow all cookies (or add exception for `accounts.google.com`)
- Firefox: Settings → Privacy & Security → Cookies → Allow all cookies
- Safari: Preferences → Privacy → Uncheck "Prevent cross-site tracking"

---

## 📝 How It Works

### Login/Signup Flow:

```
User clicks "Continue with Google"
         ↓
Google Identity Services initialized
         ↓
Google Sign-In popup appears
         ↓
User selects Google account
         ↓
Google returns JWT credential
         ↓
Frontend decodes JWT (email, name)
         ↓
POST /api/auth/google with decoded info
         ↓
Backend creates/finds user
         ↓
Backend returns JWT token
         ↓
Frontend stores token + user info
         ↓
Redirect to /plan
```

### JWT Decoding:
```javascript
const decoded = JSON.parse(atob(response.credential.split('.')[1]))
// decoded.email, decoded.name, decoded.given_name
```

---

## 🌐 Production Deployment

For production, you'll need to:

1. **Update OAuth Consent Screen**:
   - Change from "Testing" to "Published"
   - Add your production domain

2. **Add Production Origins**:
   ```
   https://yourdomain.com
   ```

3. **Add Production Redirect URIs**:
   ```
   https://yourdomain.com/login
   https://yourdomain.com/signup
   ```

4. **Update Frontend `.env`**:
   ```env
   VITE_GOOGLE_CLIENT_ID=your-prod-client-id
   VITE_API_BASE_URL=https://api.yourdomain.com
   ```

---

## 🔒 Security Best Practices

### ✅ DO:
- Verify the JWT token on the backend (not done in demo for simplicity)
- Use HTTPS in production
- Store tokens securely (httpOnly cookies in production)
- Implement token refresh

### ❌ DON'T:
- Share your Client Secret (we don't use it on frontend)
- Commit `.env` file to git (it's in `.gitignore`)
- Trust client-side decoded JWT without verification

---

## 📚 Additional Resources

- [Google Identity Services](https://developers.google.com/identity/gsi/web/guides/overview)
- [Google OAuth 2.0](https://developers.google.com/identity/protocols/oauth2)
- [JWT.io](https://jwt.io/) - Decode JWT tokens

---

## ✅ Checklist

Before deploying:
- [ ] Google Cloud Project created
- [ ] OAuth consent screen configured
- [ ] OAuth Client ID created
- [ ] Client ID added to frontend `.env`
- [ ] Authorized origins configured
- [ ] Backend `/auth/google` endpoint working
- [ ] Login with Google tested
- [ ] Signup with Google tested
- [ ] Email/password login still works
- [ ] Email/password signup still works

---

## 🎉 You're Done!

Both Google OAuth and normal email/password authentication are now working!

Users can:
- ✅ Sign up with Google
- ✅ Sign up with email/password
- ✅ Login with Google
- ✅ Login with email/password
- ✅ Switch between methods seamlessly

---

**Need help?** Check the [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) guide.

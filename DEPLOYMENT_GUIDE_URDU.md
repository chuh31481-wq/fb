# Manus-X Deployment Guide (Urdu/Hindi)

## 📋 Overview

Ye guide aapko batayega ke kaise aap Manus-X ko deploy karein:
- **Frontend**: Vercel pe (users ke liye)
- **Backend**: GitHub Actions ke through (automation execution)

## 🗂️ Files Ka Structure

### Frontend Files (Vercel ke liye - Alag Repo)
```
frontend-repo/
├── frontend/               # Poora frontend folder
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── ...
├── vercel.json            # Vercel configuration
├── .vercelignore          # Ignore files
├── package.json           # Root package.json (frontend ko point karega)
└── README.md
```

### Backend Files (GitHub Actions ke liye - Alag Repo)
```
backend-repo/
├── backend/               # Poora backend folder
│   ├── server/
│   ├── shared/
│   ├── package.json
│   ├── tsconfig.json
│   └── drizzle.config.ts
├── .github/
│   └── workflows/
│       └── backend-automation.yml    # Main automation workflow
├── .env.example           # Environment variables template
└── README.md
```

## 🚀 Deployment Steps

### Step 1: Frontend Deploy (Vercel)

1. **Naya GitHub Repository Banayein (Frontend)**
   ```bash
   # Local machine pe
   mkdir manus-x-frontend
   cd manus-x-frontend
   
   # Frontend files copy karein
   cp -r /path/to/original/frontend ./
   cp /path/to/original/vercel.json ./
   cp /path/to/original/.vercelignore ./
   
   # Git initialize karein
   git init
   git add .
   git commit -m "Initial frontend setup"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/manus-x-frontend.git
   git push -u origin main
   ```

2. **Vercel Pe Deploy Karein**
   - [Vercel Dashboard](https://vercel.com/dashboard) pe jayein
   - "New Project" click karein
   - Apna `manus-x-frontend` repo select karein
   - **Build Settings**:
     - Framework Preset: `Vite`
     - Build Command: `cd frontend && npm run build`
     - Output Directory: `frontend/dist`
     - Install Command: `cd frontend && npm install`
   
3. **Environment Variables Set Karein (Vercel)**
   - Project Settings → Environment Variables
   - Add karein:
     ```
     VITE_API_URL=https://api.yourdomain.com  # Aapka backend URL
     ```

### Step 2: Backend Deploy (GitHub Actions)

1. **Naya GitHub Repository Banayein (Backend)**
   ```bash
   # Local machine pe
   mkdir manus-x-backend
   cd manus-x-backend
   
   # Backend files copy karein
   cp -r /path/to/original/backend ./
   cp -r /path/to/original/.github ./
   cp /path/to/original/.env.example ./
   
   # Git initialize karein
   git init
   git add .
   git commit -m "Initial backend setup"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/manus-x-backend.git
   git push -u origin main
   ```

2. **GitHub Secrets Configure Karein**
   - GitHub repo → Settings → Secrets and variables → Actions
   - **New repository secret** click karein
   - Ye secrets add karein:
   
   ```
   DATABASE_URL              # PostgreSQL connection string
   SESSION_SECRET            # Session encryption key (32+ characters)
   GEMINI_API_KEY           # Google Gemini API key
   GEMINI_API_KEY_1         # (Optional) Additional keys for rotation
   GEMINI_API_KEY_2         # (Optional)
   ...upto GEMINI_API_KEY_10
   ```

3. **Workflow Test Karein**
   - Repo → Actions tab pe jayein
   - "Backend Automation Workflow" select karein
   - "Run workflow" click karein
   - Test task ID aur prompt enter karein

### Step 3: Frontend Ko Backend Se Connect Karein

1. **Frontend Code Update**
   - `frontend/src/` mein API calls update karein
   - Backend URL ko environment variable se lein:
   ```typescript
   const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
   
   // API calls
   fetch(`${API_URL}/api/tasks`, {...})
   ```

2. **CORS Configuration (Backend)**
   - Backend mein CORS allow karein Vercel domain ke liye
   - `backend/server/index.ts` mein:
   ```typescript
   app.use(cors({
     origin: ['https://your-frontend.vercel.app'],
     credentials: true
   }));
   ```

## 🔐 Environment Variables Guide

### Frontend (.env.local)
```bash
VITE_API_URL=https://api.yourdomain.com
```

### Backend (GitHub Secrets)
```bash
# Database
DATABASE_URL=postgresql://user:pass@host:5432/dbname

# Authentication & Security
SESSION_SECRET=your-32-character-minimum-secret

# AI Service (Required)
GEMINI_API_KEY=your-gemini-api-key

# AI Service (Optional - for rotation)
GEMINI_API_KEY_1=key1
GEMINI_API_KEY_2=key2
# ... up to GEMINI_API_KEY_10
```

## 🔄 Kaise Kaam Karta Hai

1. **User Frontend Pe Prompt Deta Hai** (Vercel)
   - User dashboard pe automation task create karta hai
   - Task database mein save hota hai

2. **Frontend Backend API Call Karta Hai**
   - POST request: `/api/tasks/:id/trigger-workflow`
   - Backend GitHub workflow trigger karta hai

3. **GitHub Actions Workflow Execute Hota Hai**
   - Workflow task ID receive karta hai
   - Database se task details fetch karta hai
   - Gemini AI se execution plan banata hai
   - Steps execute karta hai
   - Results database mein save karta hai

4. **User Results Dekh Sakta Hai**
   - Frontend regularly API poll karta hai
   - Updated task status display hota hai
   - Results aur logs show hote hain

## 📝 Important Notes

### Database Setup
- **Neon PostgreSQL** use karein (recommended)
- Connection pooling enable rakhen
- Database URL dono jagah same hona chahiye (secrets mein)

### Gemini API Keys
- Minimum 1 key required hai
- Multiple keys add karein rate limiting ke liye
- Keys automatically rotate hoti hain error pe

### Security Best Practices
- ✅ Secrets ko hardcode KABHI mat karein
- ✅ GitHub Secrets mein hi store karein
- ✅ Environment variables use karein
- ✅ HTTPS enforce karein production mein
- ✅ CORS properly configure karein

## 🐛 Troubleshooting

### Frontend Issues
**Problem**: API calls fail ho rahi hain
**Solution**: 
- VITE_API_URL check karein
- CORS configuration verify karein
- Network tab mein errors dekhen

### Backend Issues
**Problem**: GitHub workflow fail ho raha hai
**Solution**:
- Actions logs check karein
- Secrets properly set hain verify karein
- Database connection test karein

### Database Issues
**Problem**: Connection errors
**Solution**:
- DATABASE_URL format check karein
- Database accessible hai verify karein
- Connection pooling enabled hai check karein

## 📞 Support

Issues ke liye:
1. GitHub Actions logs check karein
2. Browser console errors dekhen
3. Database connectivity test karein
4. Environment variables verify karein

## ✅ Final Checklist

Frontend Deployment:
- [ ] GitHub repo created
- [ ] Vercel se connected
- [ ] Environment variables set
- [ ] Build successful
- [ ] Production URL working

Backend Deployment:
- [ ] GitHub repo created  
- [ ] All secrets configured
- [ ] Workflow file updated
- [ ] Test workflow successful
- [ ] Database connected

Integration:
- [ ] Frontend → Backend communication working
- [ ] CORS configured properly
- [ ] Task creation working
- [ ] Workflow triggering working
- [ ] Results displaying properly

---

🎉 **Congratulations!** Aapka Manus-X platform ab live hai!

Users ab:
1. Frontend pe ja kar sign in kar sakte hain
2. Automation tasks create kar sakte hain
3. AI automatically workflows execute karega
4. Results real-time dekh sakte hain

**Happy Automating! 🚀**

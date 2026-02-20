``
# 🌟 **Task Management System - Fullstack Software Engineering Assessment**

## **Track A: Full-Stack Engineer (Backend + Next.js Frontend)** ✅


## **🚀 Live Demo Video (90 Seconds)**
📹 **[COMPLETE WORKING DEMO](https://www.loom.com/share/b6b28e90caa045caab92c99c148ff697)**  
*✅ Backend → Frontend → Register → CRUD → Prisma Database → Logout*

---

## **🛠️ Tech Stack**
```
Frontend:     Next.js 16 + TypeScript 5.9 + TailwindCSS + React 19
Backend:      Node.js 20 + Express 5 + TypeScript 5.9 + Prisma ORM 5.20
Database:     PostgreSQL 16 + **Prisma Studio** (Live Data Viewer)
Authentication: JWT (Access: 15min + Refresh: 7days) + bcrypt (12 rounds)
Security:     User-scoped tasks + Input validation + HTTP status codes
```

---

## **✅ Assessment Requirements - 100% Implemented**

| **Requirement** | **Status** | **Implementation** |
|-----------------|------------|-------------------|
| User Registration/Login/Logout | ✅ | `POST /api/auth/register`, `/login` |
| JWT Tokens (Access + Refresh) | ✅ | `utils/auth.ts` + Token rotation |
| bcrypt Password Hashing | ✅ | 12-round salting in `AuthService.ts` |
| Full Task CRUD | ✅ | `GET/POST/PATCH/DELETE /api/tasks` |
| User-specific Tasks | ✅ | `userId` filtering + `authMiddleware` |
| Pagination + Filter + Search | ✅ | `GET /tasks?page=1&status=DONE&search=urgent` |
| TypeScript Everywhere | ✅ | Full type safety |
| **Prisma ORM + PostgreSQL** | ✅ | **`npx prisma studio`** for live data |
| Proper Error Handling | ✅ | 400/401/404/500 status codes |

---

## **📱 Project Structure**

```
Task-Management-System/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── controllers/        # Business logic
│   │   ├── services/           # Database operations
│   │   ├── routes/             # API endpoints
│   │   ├── middleware/auth.ts  # JWT protection
│   │   └── utils/auth.ts       # Token generation
│   ├── prisma/schema.prisma    # **DATABASE MODELS**
│   └── package.json
├── frontend/                   # Next.js 16 App Router
│   ├── src/app/
│   │   ├── page.tsx           # Register/Login
│   │   └── tasks/page.tsx     # Dashboard
│   ├── src/contexts/          # Auth state
│   ├── src/lib/api.ts         # API client
│   └── package.json
└── README.md
```

---

## **🎬 Demo Flow (Watch 90-Second Video)**

```
✅ Backend: npm run dev → localhost:5000
✅ Frontend: npm run dev → localhost:3000  
✅ Prisma Studio: npx prisma studio → localhost:5555
✅ Register: shreya@example.com/password123 → Auto-login
✅ Tasks Dashboard → Create "Submit assignment"
✅ Toggle "Done" → Delete task
✅ Prisma Studio verification → Logout
```

**[WATCH FULL DEMO →](https://www.loom.com/share/b6b28e90caa045caab92c99c148ff697)**

---

## **🔧 Quick Setup (3 Minutes)**

```bash
# Clone & Install
git clone https://github.com/Shreya9808/Task-Management-Shreya-Lakhera
cd Task-Management-Shreya-Lakhera

# Terminal 1: Backend API + Database
cd backend
npm install
npx prisma db push    # ✅ Create database tables
npm run dev           # ✅ http://localhost:5000

# Terminal 2: Frontend Website  
cd ../frontend
npm install
npm run dev           # ✅ http://localhost:3000

# Terminal 3: Prisma Database Viewer (LIVE DATA!)
cd ../backend
npx prisma studio     # ✅ http://localhost:5555
```

**Test Account:** `shreya@example.com` / `password123`

---

## **🔐 API Endpoints Documentation**

```bash
# Authentication
POST /api/auth/register    # {email, password}
POST /api/auth/login       # Returns JWT tokens
POST /api/auth/refresh     # New access token
POST /api/auth/logout      # Clear tokens

# Tasks (Auth Required)
GET   /api/tasks           # ?page=1&limit=10&status=DONE&search=urgent
POST  /api/tasks           # {title, description}
PATCH /api/tasks/:id/toggle # Mark done/undone
DELETE /api/tasks/:id      # Delete task
```

---

## **📊 Database Schema (Prisma)**

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   // bcrypt hash (12 rounds)
  tasks     Task[]
  createdAt DateTime @default(now())
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  status      Status   @default(TODO)
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  createdAt   DateTime @default(now())
}

enum Status {
  TODO
  IN_PROGRESS
  DONE
}
```

**View Live Data:** `npx prisma studio` [web:554]

---

## **🎨 Frontend Features**

- ✅ **Beautiful UI** - TailwindCSS + Modern gradients
- ✅ **Responsive** - Mobile + Desktop perfect
- ✅ **Auto-login** after registration (modern UX)
- ✅ **Protected Routes** - Tasks require authentication
- ✅ **Real-time Updates** - Create/Delete instantly reflects
- ✅ **Loading States** - Professional UX
- ✅ **Error Handling** - Clear user feedback

---

## **🛡️ Security Features**

```
✅ Passwords: bcrypt 12-round hashing
✅ Tokens: JWT Access (15min) + Refresh (7 days)
✅ Tasks: User-scoped only (no data leaks)
✅ API: Auth middleware protection
✅ Validation: Input sanitization + Zod
✅ Headers: CORS + Content-Type + Helmet
```

---


## **👩‍💻 Author**

**Shreya Lakhera**  
**Full-Stack Developer**  
**Delhi,uttarakhand, India**  
**Email: shreya922@gmail.com**

---

## **🎓 Learning Outcomes Demonstrated**

```
✅ Fullstack architecture (Next.js + Express + Prisma)
✅ Modern authentication (JWT + Refresh tokens + bcrypt)
✅ RESTful API design + HTTP standards (201-500 codes)
✅ TypeScript end-to-end type safety
✅ Prisma ORM + PostgreSQL (npx prisma studio proof)
✅ State management (React Context + localStorage)
✅ Responsive UI/UX (TailwindCSS + Mobile-first)
✅ Clean code + MVC patterns + Error boundaries
✅ Professional documentation + Live demo video
```

---

**🎥 [3-minutes 47-Seconds Loom Demo Shows EVERYTHING Working!](https://www.loom.com/share/b6b28e90caa045caab92c99c148ff697)**

**✅ Backend → Frontend → Prisma Database → Full CRUD → Perfect!**




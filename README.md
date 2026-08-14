<div align="center">

# 🛵 Delivery Route Optimizer

**Find the fastest delivery route across 100 real Dhaka locations — on a live map, with real-time traffic.**

![status](https://img.shields.io/badge/status-active-brightgreen)
![node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)
![react](https://img.shields.io/badge/frontend-React%20%2B%20Vite-61DAFB?logo=react&logoColor=white)
![express](https://img.shields.io/badge/backend-Express-000000?logo=express&logoColor=white)
![license](https://img.shields.io/badge/license-free%20to%20use-blue)

</div>

---

## 📖 About this project

This app started as a simple Java Swing project (built in NetBeans) that found the shortest delivery route between a few places in Dhaka. It has now grown into a **full web app** with:

- 🗺️ A real, colourful map of Dhaka city
- 📍 100 real locations to pick from
- 🚦 Traffic that changes with the actual time of day
- 🛠️ An admin panel to manage everything, no coding needed

You pick a **pickup point** and a **drop-off point**, and the app finds the fastest route using **Dijkstra's Algorithm** — a well-known shortest-path algorithm used in real navigation apps.

---

## ✨ Features

| Feature | What it does |
|---|---|
| 📍 **100 Dhaka locations** | Uttara, Mirpur, Gulshan, Banani, Dhanmondi, Motijheel, Old Dhaka, Mohammadpur, Jatrabari, Savar, and more |
| 🗺️ **Live, colourful map** | Real streets, parks, and water — just like Google Maps, powered by free OpenStreetMap data |
| ⚡ **Smart routing** | Dijkstra's algorithm finds the fastest path across 132 connected roads |
| 🚦 **Real-time traffic** | Checks the actual clock time and adds rush-hour delays automatically during Dhaka office hours |
| 💰 **Trip summary** | Shows total time, distance, and estimated fuel cost (in Taka) |
| 🛠️ **Admin panel** | Add, edit, or remove locations and roads — no code needed |
| 📋 **Road list** | See every road and its cost in a searchable table |

---

## 🚦 How the traffic feature works

The app looks at the real current time in Dhaka and adjusts travel time automatically:

| Time of day | Traffic | Speed |
|---|---|---|
| 7:30 AM – 10:30 AM | 🔴 Rush hour (morning office rush) | 1.6× slower |
| 4:30 PM – 8:00 PM | 🔴 Rush hour (evening office rush) | 1.6× slower |
| Rest of the day | 🟢 Normal traffic | Normal speed |
| 10:30 PM – 7:30 AM | 🔵 Light traffic (late night) | 0.75× faster |

You can also manually switch between Rush / Normal / Light from the app to compare travel times.

> **Note:** This project does not use a paid live-traffic API (like Google Maps Traffic). It works out traffic using the real clock time and well-known Dhaka rush-hour patterns. It's a smart estimate for a project/demo, not a live GPS feed.

---

## 🧱 Built with

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Map | Leaflet + OpenStreetMap (free, no API key needed) |
| Icons | lucide-react |
| Backend | Node.js + Express |
| Algorithm | Dijkstra's Shortest Path |
| Styling | Plain CSS (no framework) |

**Why not Google Maps?** Google Maps needs a paid API key and billing setup, which is a lot of hassle for a student/demo project. This app uses **Leaflet + OpenStreetMap** instead — it looks and works the same way, real streets and all, but it's completely free with zero setup.

---

## 📁 Project structure

```
delivery-route-optimizer/
├── backend/                 # Node.js + Express API
│   ├── graph.js              # 100 locations + 132 roads
│   ├── store.js               # keeps track of live changes made in Admin Panel
│   ├── dijkstra.js             # the shortest-path algorithm
│   ├── traffic.js               # real-time traffic logic
│   └── server.js                 # the API server
│
├── frontend/                # React app
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       └── components/           # Map, forms, admin panel, etc.
│
├── README.md                 # you are here
└── BANGLA-SETUP-GUIDE.md      # ধাপে ধাপে বাংলা গাইড
```

---

## 🚀 How to run it

You need **[Node.js](https://nodejs.org)** (version 18 or newer) installed.

### Step 1 — Start the backend

```bash
cd backend
npm install
npm start
```

You should see:
```
Delivery Route Optimizer API running on http://localhost:5000
```

### Step 2 — Start the frontend (in a new terminal)

```bash
cd frontend
npm install
npm run dev
```

Open the link it shows you (usually `http://localhost:5173`) in your browser. 🎉

> Both the backend and frontend need to stay running at the same time.

> 🇧🇩 বাংলায় সহজ ধাপে ধাপে নির্দেশনার জন্য **[BANGLA-SETUP-GUIDE.md](./BANGLA-SETUP-GUIDE.md)** ফাইলটি দেখুন।

---

## 🛠️ Using the Admin Panel

1. Click the **Admin** tab at the top of the app.
2. Enter the admin key: `admin123` (this is the default — you can change it, see below).
3. From here you can:
   - ➕ Add a new location
   - ➕ Add a new road between two locations
   - ✏️ Edit a road's time or distance
   - 🗑️ Delete a location or road
   - 🔄 Reset everything back to the original 100 locations

**To change the admin key:**
```bash
# macOS / Linux
ADMIN_KEY=your-new-key npm start

# Windows PowerShell
$env:ADMIN_KEY="your-new-key"; npm start
```

⚠️ Changes made in the Admin Panel only last while the server is running. Restarting the backend resets everything. To make permanent changes, edit `backend/graph.js` directly.

---

## 🔌 API quick reference

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/graph` | Get all locations and roads |
| GET | `/api/traffic` | Get the current traffic condition |
| POST | `/api/shortest-path` | Get the fastest route between two points |
| POST/PUT/DELETE | `/api/admin/*` | Manage locations and roads (needs admin key) |

---

## 📄 License

Free to use and modify for coursework, learning, or your own portfolio.


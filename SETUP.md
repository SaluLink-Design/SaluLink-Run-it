# Quick Start Guide

## Prerequisites

- Node.js 18+ and npm
- Python 3.8+ and pip

## Setup Steps

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
cd ..
```

### 3. Start the Application

**Option A: Start both servers manually**

Terminal 1 (Backend):

```bash
cd backend
python main.py
```

Terminal 2 (Frontend):

```bash
npm run dev
```

**Option B: Use the start script (Linux/Mac)**

```bash
./start.sh
```

### 4. Access the Application

- Frontend: <http://localhost:3000>
- Backend API: <http://localhost:8000>

## Troubleshooting

### Backend can't find CSV files

Make sure the CSV files are in the `data/` directory:

- `data/Cardiovascular and Endocrine Conditions.csv`
- `data/Cardiovascular and Endocrine Treatments.csv`
- `data/Cardiovascular and Endocrine Medicine.csv`

### Port already in use

- Backend: Change port in `backend/main.py` (default: 8000)
- Frontend: Change port in `package.json` scripts (default: 3000)

### CORS errors

Make sure the backend is running and the CORS settings in `backend/main.py` match your frontend URL.

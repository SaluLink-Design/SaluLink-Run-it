# Authi 1.0 Backend API

Python FastAPI backend for the Authi 1.0 clinical condition identification system.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Make sure the CSV files are in the `data/` directory:
   - Cardiovascular and Endocrine Conditions.csv
   - Cardiovascular and Endocrine Treatments.csv

3. Run the server:
```bash
python main.py
```

Or with uvicorn:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Endpoints

### POST /analyze
Analyzes a clinical note and returns identified conditions with ICD codes and treatment protocols.

**Request Body:**
```json
{
  "clinical_note": "Patient presents with chronic dyspnea and edema..."
}
```

**Response:**
```json
{
  "clinical_note": "...",
  "identified_conditions_data": [
    {
      "condition_name": "Cardiac Failure",
      "icd_details": [...],
      "treatment_protocols": [...]
    }
  ]
}
```


# Authi 1.0 - Clinical Condition Identification System

A web application that identifies Cardiovascular and Endocrine conditions from clinical notes using ClinicalBERT-inspired keyword matching, and retrieves ICD codes, descriptions, and treatment protocols.

## Features

- **Clinical Note Analysis**: Input clinical notes and identify relevant conditions
- **ICD Code Retrieval**: Automatically retrieve ICD codes and descriptions for identified conditions
- **Treatment Protocols**: Get diagnostic and ongoing management protocols for each condition
- **Modern UI**: Clean, responsive interface built with Next.js and Tailwind CSS

## Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Main page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx         # App header
│   ├── ClinicalNoteInput.tsx  # Input component
│   └── ResultsDisplay.tsx      # Results display component
├── backend/               # Python FastAPI backend
│   ├── main.py           # API server
│   └── requirements.txt  # Python dependencies
├── data/                  # CSV data files
│   ├── Cardiovascular and Endocrine Conditions.csv
│   ├── Cardiovascular and Endocrine Treatments.csv
│   └── Cardiovascular and Endocrine Medicine.csv
└── package.json           # Node.js dependencies
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- pip

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Start the backend server:
```bash
python main.py
```

The backend will run on `http://localhost:8000`

### Frontend Setup

1. Install Node.js dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Usage

1. Start both the backend and frontend servers
2. Open `http://localhost:3000` in your browser
3. Enter a clinical note in the input field
4. Click "Analyze Clinical Note" to see results
5. View identified conditions, ICD codes, and treatment protocols

## Example Clinical Notes

- "Patient presents with chronic dyspnea and edema. Past medical history includes high blood pressure and an old diagnosis of type 2 diabetes."
- "The patient has excessive urination and thirst, suggestive of DI. No other significant findings."
- "Patient reports elevated blood pressure readings over the past month. Family history of hypertension present."

## Technologies Used

### Frontend
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

### Backend
- FastAPI
- Pandas
- Python 3.8+

## API Documentation

The backend API provides the following endpoint:

### POST /analyze

Analyzes a clinical note and returns identified conditions.

**Request:**
```json
{
  "clinical_note": "Patient presents with..."
}
```

**Response:**
```json
{
  "clinical_note": "...",
  "identified_conditions_data": [
    {
      "condition_name": "Cardiac Failure",
      "icd_details": [
        {
          "ICD-CODE": "I50.0",
          "DESCRIPTION": "Congestive heart failure"
        }
      ],
      "treatment_protocols": [...]
    }
  ]
}
```

## Notes

- The system uses keyword matching with whole-word boundaries to identify conditions
- ClinicalBERT tokenizer is loaded but the current implementation uses keyword matching
- CSV files must be in the `data/` directory for the backend to function

## License

This project is for educational/demonstration purposes.


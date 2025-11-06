from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import re
from typing import List, Dict, Optional

app = FastAPI(title="Authi 1.0 API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load CSV files
import os
csv_dir = os.path.join(os.path.dirname(__file__), '..', 'data')
try:
    conditions_path = os.path.join(csv_dir, 'Cardiovascular and Endocrine Conditions.csv')
    treatments_path = os.path.join(csv_dir, 'Cardiovascular and Endocrine Treatments.csv')
    conditions_df = pd.read_csv(conditions_path)
    # Treatments CSV has duplicate column names, need to handle header row properly
    treatments_df = pd.read_csv(treatments_path, skiprows=1)
    # Rename columns to be unique
    treatments_df.columns = [
        'CONDITION',
        'DIAGNOSTIC_BASKET_DESC',
        'DIAGNOSTIC_BASKET_CODE',
        'DIAGNOSTIC_BASKET_COUNT',
        'ONGOING_MGMT_DESC',
        'ONGOING_MGMT_CODE',
        'ONGOING_MGMT_COUNT',
        'ONGOING_MGMT_SPECIALISTS'
    ]
except Exception as e:
    print(f"Error loading CSV files: {e}")
    conditions_df = None
    treatments_df = None

# Target conditions and keywords
# Note: Condition names must match exactly as they appear in CSV files
target_conditions = [
    'Cardiac Failure',
    'Hypertension',
    'Diabetes Insipidus',
    'Diabetes Mellitus Type 1',
    'Diabetes Mellitus Type 2'
]

condition_keywords = {
    'Cardiac Failure': [
        'heart failure', 'congestive heart failure', 'CHF', 'systolic dysfunction',
        'diastolic dysfunction', 'dyspnea', 'orthopnea', 'paroxysmal nocturnal dyspnea',
        'edema', 'pulmonary edema', 'jugular venous distension', 'JVD',
        'cardiomyopathy', 'ejection fraction', 'reduced ejection fraction', 'HFpEF', 'HFrEF',
        'ventricular dysfunction', 'ischemic cardiomyopathy', 'dilated cardiomyopathy',
        'restrictive cardiomyopathy', 'hypertrophic cardiomyopathy', 'arrhythmia', 'palpitations',
        'fatigue', 'weakness', 'ascites', 'pleural effusion', 'BNP', 'NT-proBNP',
        'family history of heart failure'
    ],
    'Hypertension': [
        'high blood pressure', 'HTN', 'elevated blood pressure', 'prehypertension',
        'systolic blood pressure', 'diastolic blood pressure', 'hypertensive crisis',
        'essential hypertension', 'primary hypertension', 'secondary hypertension',
        'renal artery stenosis', 'pheochromocytoma', 'aldosteronism', 'sleep apnea',
        'headache', 'dizziness', 'blurred vision', 'chest pain', 'shortness of breath',
        'family history of hypertension', 'antihypertensive medications'
    ],
    'Diabetes Insipidus': [
        'DI', 'polyuria', 'polydipsia', 'excessive urination', 'excessive thirst',
        'dehydration', 'hypernatremia', 'dilute urine', 'low urine osmolality',
        'central diabetes insipidus', 'nephrogenic diabetes insipidus', 'vasopressin',
        'ADH deficiency', 'arginine vasopressin', 'desmopressin', 'pituitary gland',
        'hypothalamus', 'lithium-induced DI', 'brain injury', 'tumor',
        'family history of diabetes insipidus', 'diabetes insipidus'
    ],
    'Diabetes Mellitus Type 1': [
        'type 1 diabetes', 'T1DM', 'insulin-dependent diabetes', 'juvenile diabetes',
        'autoimmune diabetes', 'beta cell destruction', 'insulin deficiency', 'insulin therapy',
        'hyperglycemia', 'ketoacidosis', 'DKA', 'polyuria', 'polydipsia', 'polyphagia',
        'weight loss', 'fatigue', 'blurred vision', 'HbA1c', 'C-peptide', 'islet cell antibodies',
        'GAD antibodies', 'ICA', 'IA-2A', 'ZnT8A', 'family history of type 1 diabetes',
        'diabetes mellitus type 1'
    ],
    'Diabetes Mellitus Type 2': [
        'type 2 diabetes', 'T2DM', 'non-insulin-dependent diabetes', 'adult-onset diabetes',
        'insulin resistance', 'relative insulin deficiency', 'hyperglycemia', 'polyuria',
        'polydipsia', 'polyphagia', 'fatigue', 'blurred vision', 'numbness', 'tingling',
        'slow-healing sores', 'frequent infections', 'HbA1c', 'oral hypoglycemic agents',
        'metformin', 'sulfonylureas', 'GLP-1 agonists', 'SGLT2 inhibitors',
        'family history of type 2 diabetes', 'obesity', 'sedentary lifestyle',
        'diabetes mellitus type 2'
    ]
}

def analyze_clinical_note(note_text: str) -> List[str]:
    """
    Analyzes a clinical note to identify the presence of predefined medical conditions
    based on associated keywords, using whole-word matching.
    """
    normalized_note = note_text.lower()
    identified_conditions = set()

    for condition, keywords in condition_keywords.items():
        for keyword in keywords:
            # Use regex with word boundaries to ensure whole-word matching
            # Handle special cases like "DI" which should match as whole word
            pattern = r'\b' + re.escape(keyword.lower()) + r'\b'
            if re.search(pattern, normalized_note):
                identified_conditions.add(condition)
                break  # Once a keyword for a condition is found, move to the next condition

    return list(identified_conditions)

def get_condition_details(condition_name: str) -> List[Dict]:
    """
    Retrieves ICD codes and descriptions for a given condition from the conditions DataFrame.
    """
    if conditions_df is None:
        return []
    
    condition_details = conditions_df[conditions_df['CHRONIC CONDITIONS'] == condition_name]
    
    results = []
    if not condition_details.empty:
        for index, row in condition_details.iterrows():
            results.append({
                'ICD-CODE': row['ICD-C0DE'],
                'DESCRIPTION': row['ICD-CODE DESCRIPTION']
            })
    return results

def get_treatment_protocols(condition_name: str) -> List[Dict]:
    """
    Retrieves diagnostic and ongoing management protocols for a given condition
    from the treatments DataFrame.
    """
    if treatments_df is None:
        return []
    
    condition_treatments = treatments_df[treatments_df['CONDITION'] == condition_name]
    
    results = []
    if not condition_treatments.empty:
        for index, row in condition_treatments.iterrows():
            diagnostic_details = {
                'Procedure or Test Description (Diagnostic)': row.get('DIAGNOSTIC_BASKET_DESC') if pd.notna(row.get('DIAGNOSTIC_BASKET_DESC')) else None,
                'Procedure or Test Code (Diagnostic)': str(row.get('DIAGNOSTIC_BASKET_CODE')) if pd.notna(row.get('DIAGNOSTIC_BASKET_CODE')) else None,
                'Number of Procedures or Tests We Cover (Diagnostic)': str(row.get('DIAGNOSTIC_BASKET_COUNT')) if pd.notna(row.get('DIAGNOSTIC_BASKET_COUNT')) else None
            }
            ongoing_details = {
                'Procedure or Test Description (Ongoing Management)': row.get('ONGOING_MGMT_DESC') if pd.notna(row.get('ONGOING_MGMT_DESC')) else None,
                'Procedure or Test Code (Ongoing Management)': str(row.get('ONGOING_MGMT_CODE')) if pd.notna(row.get('ONGOING_MGMT_CODE')) else None,
                'Number of Procedures or Tests We Cover (Ongoing Management)': str(row.get('ONGOING_MGMT_COUNT')) if pd.notna(row.get('ONGOING_MGMT_COUNT')) else None
            }
            results.append({
                'condition': condition_name,
                'diagnostic_protocols': diagnostic_details,
                'ongoing_management_protocols': ongoing_details
            })
    return results

def authi_system(clinical_note: str) -> Dict:
    """
    Authi 1.0 system to identify Cardiovascular and Endocrine conditions
    from a clinical note, retrieve ICD codes, descriptions, and treatment protocols.
    """
    results = {
        'clinical_note': clinical_note,
        'identified_conditions_data': []
    }

    identified_conditions = analyze_clinical_note(clinical_note)

    if not identified_conditions:
        return results

    for condition in identified_conditions:
        condition_details = get_condition_details(condition)
        treatment_protocols = get_treatment_protocols(condition)

        results['identified_conditions_data'].append({
            'condition_name': condition,
            'icd_details': condition_details,
            'treatment_protocols': treatment_protocols
        })
    return results

class ClinicalNoteRequest(BaseModel):
    clinical_note: str

@app.get("/")
def read_root():
    return {"message": "Authi 1.0 API is running"}

@app.post("/analyze")
def analyze_note(request: ClinicalNoteRequest):
    try:
        result = authi_system(request.clinical_note)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)


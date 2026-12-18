globalThis.MEDI_DATA = {
  "drugs": [
    {
      "id": 1,
      "name": "Amlodipine",
      "category": "Calcium Channel Blocker",
      "description": "Used to treat hypertension and angina."
    },
    {
      "id": 2,
      "name": "Atorvastatin",
      "category": "Statin",
      "description": "Used to lower cholesterol."
    },
    {
      "id": 3,
      "name": "Aspirin",
      "category": "Antiplatelet / NSAID",
      "description": "Used for pain relief and prevention of platelet aggregation."
    },
    {
      "id": 4,
      "name": "Metformin",
      "category": "Biguanide",
      "description": "Used to manage type 2 diabetes."
    },
    {
      "id": 5,
      "name": "Omeprazole",
      "category": "Proton Pump Inhibitor",
      "description": "Reduces gastric acid secretion."
    },
    {
      "id": 6,
      "name": "Warfarin",
      "category": "Vitamin K Antagonist",
      "description": "An anticoagulant used to prevent blood clots."
    },
    {
      "id": 7,
      "name": "Ibuprofen",
      "category": "NSAID",
      "description": "Used to relieve pain, fever, and inflammation."
    },
    {
      "id": 8,
      "name": "Amoxicillin",
      "category": "Penicillin Antibiotic",
      "description": "Used to treat susceptible bacterial infections."
    },
    {
      "id": 9,
      "name": "Losartan",
      "category": "Angiotensin II Receptor Blocker",
      "description": "Used to treat hypertension."
    },
    {
      "id": 10,
      "name": "Metoprolol",
      "category": "Beta Blocker",
      "description": "Used to manage hypertension and certain heart conditions."
    }
  ],
  "drug_interactions": [
    {
      "id": 1,
      "drug_a": "Warfarin",
      "drug_b": "Aspirin",
      "severity": "Increased bleeding risk",
      "clinical_effect": "Concomitant use may increase the risk of bleeding.",
      "management": "Closely monitor patients receiving aspirin with warfarin.",
      "source": "DailyMed - Warfarin Sodium, Section 7.3",
      "verification_status": "Verified"
    }
  ],
  "drug_allergies": [
    {
      "id": 1,
      "drug_name": "Amoxicillin",
      "allergy_name": "Penicillin allergy",
      "warning": "Amoxicillin is a penicillin-class antibiotic. Patients with a documented penicillin allergy require clinical assessment before use.",
      "source": "DailyMed - Amoxicillin labeling"
    },
    {
      "id": 2,
      "drug_name": "Aspirin",
      "allergy_name": "Aspirin hypersensitivity",
      "warning": "Aspirin may cause hypersensitivity reactions in susceptible patients.",
      "source": "DailyMed - Aspirin labeling"
    }
  ],
  "drug_disease_warnings": [
    {
      "id": 1,
      "drug_name": "Metformin",
      "disease_name": "Severe kidney impairment",
      "warning": "Metformin is contraindicated in patients with an eGFR below 30 mL/min/1.73 m².",
      "source": "FDA - Metformin prescribing information"
    },
    {
      "id": 2,
      "drug_name": "Ibuprofen",
      "disease_name": "Peptic ulcer disease",
      "warning": "NSAIDs may increase the risk of gastrointestinal ulceration and bleeding.",
      "source": "FDA - NSAID safety information"
    },
    {
      "id": 3,
      "drug_name": "Warfarin",
      "disease_name": "Active bleeding",
      "warning": "Warfarin is contraindicated in patients with active pathological bleeding.",
      "source": "DailyMed - Warfarin labeling"
    }
  ]
};

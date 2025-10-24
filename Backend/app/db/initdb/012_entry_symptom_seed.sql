-- Add Data into app.entry_symptoms Table
INSERT INTO TABLE app.entry_symptoms(
    user_id, symptom_code, confidence, severity, attrs, created_at
)VALUES(
    1, 'R51', .95, 2, {'note': 'Mild Headache'} , NOW()
),(
    2, 'R51', .9, 2, {'note': 'Hafif Baş Ağrısı'} , NOW()
),(
    3, 'R51', .8, 1, {'note': 'Coughs and Sore Throat'} , NOW()
),(
    4, 'R51', .7, 1, {'note': 'Slight Chest Pain'} , NOW()
),(
    5, 'R51', .75, 3, {'note': 'İshal'} , NOW()
);
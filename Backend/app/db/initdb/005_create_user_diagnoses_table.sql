CREATE TABLE IF NOT EXISTS app.user_diagnoses (
    id            SERIAL PRIMARY KEY,
    user_id       INT NOT NULL REFERENCES app.users(id),
    diagnosis_code TEXT REFERENCES ref.icd_terms(icd_code),
    source        TEXT NOT NULL DEFAULT 'self',
    recorded_at   TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT user_diagnoses_source_chk
      CHECK (source IN ('self','doc','dr'))
);

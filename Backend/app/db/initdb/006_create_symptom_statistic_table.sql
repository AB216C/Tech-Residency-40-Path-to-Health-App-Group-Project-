-- Symptom statistics aggregated per period
-- (Reference icd_terms by icd_code, not id, to match the VARCHAR type)
CREATE TABLE IF NOT EXISTS app.symptom_statistics (
    id           SERIAL PRIMARY KEY,
    user_id      INT NOT NULL REFERENCES app.users(id) ON DELETE CASCADE,
    symptom_id   INT NOT NULL REFERENCES app.entry_symptoms(id) ON DELETE CASCADE,
    icd_code     VARCHAR(10) NOT NULL REFERENCES ref.icd_terms(icd_code) ON DELETE CASCADE,
    period_type  TEXT NOT NULL CHECK (period_type IN ('daily', 'weekly', 'monthly')),
    period_start DATE NOT NULL,
    period_end   DATE NOT NULL,
    last_updated TIMESTAMPTZ DEFAULT NOW()
    -- Optional uniqueness to prevent duplicate rows for the same period & term:
    -- ,CONSTRAINT symptom_stats_unique UNIQUE (user_id, icd_code, period_type, period_start, period_end)
);

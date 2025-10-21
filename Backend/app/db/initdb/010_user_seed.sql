-- Add Data into app.user Table
-- 1.
INSERT INTO app.users(
    first_name, last_name, email, locale, auth_provider,
    external_user_id, is_active, created_at, updated_at, last_login_at 
)VALUES(
    'Heidi', 'Johnson', 'hjohnson12@email.com', 'en', 'auth0',
    'auth0|def277', TRUE, NOW(), NOW(), NOW()
),(
    'Jacob', 'James-Morris', 'mjmorris1@email.com', 'tr', 'auth0',
    'auth0|sew123', TRUE, NOW(), NOW(), NOW()
),(
    'Tiffany', 'Jacobs', 'sweettj2001@email.com', 'en', 'auth0',
    'auth0|hdu340', TRUE, NOW(), NOW(), NOW()
);
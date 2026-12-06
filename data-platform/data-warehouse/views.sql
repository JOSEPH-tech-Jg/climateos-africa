CREATE VIEW county_risk_current AS
SELECT county, country, hazard, score, severity, summary
FROM climate_risks
WHERE valid_to >= CURRENT_DATE;

CREATE VIEW farmer_exposure AS
SELECT f.id AS farmer_id, f.county, f.country, r.hazard, r.score
FROM farmers f
JOIN climate_risks r ON r.county = f.county AND r.country = f.country;

CREATE VIEW carbon_issuance AS
SELECT p.name, p.county, c.vintage, c.tonnes, c.status, c.price_usd
FROM carbon_credits c
JOIN carbon_projects p ON p.id = c.project_id;

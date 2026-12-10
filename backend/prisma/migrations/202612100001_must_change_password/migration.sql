-- Operator-provisioned pilot accounts receive a temporary password that the
-- user must replace before the account can use the rest of the API.
ALTER TABLE "User"
ADD COLUMN "mustChangePassword" BOOLEAN NOT NULL DEFAULT false;

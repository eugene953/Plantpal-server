//// 
npx prisma generate
npm run dev
npx prisma migrate dev --name init


for testing the notification remider
-- Set nextWatering to 2 minutes from now
UPDATE "WateringNeed"
SET "nextWatering" = NOW() + INTERVAL '2 minutes'
WHERE "id" = 1; -- replace 1 with your test plant's wateringNeed id

//
UPDATE "WateringNeed"
SET "nextWatering" = NOW() + INTERVAL '1 day'
WHERE "id" = 1; -- replace 1 with your test plant's wateringNeed id

// reset all to 1 day for usseris 0f 15
UPDATE "WateringNeed" wn
SET "nextWatering" = NOW() + INTERVAL '1 day'
WHERE wn."plantId" IN (
  SELECT p."id"
  FROM "Plant" p
  WHERE p."userId" = 15
);

// set all
UPDATE "WateringNeed" wn
SET "nextWatering" = NOW() + INTERVAL '1 minute'
WHERE wn."plantId" IN (
  SELECT p."id"
  FROM "Plant" p
  WHERE p."userId" = 15
);


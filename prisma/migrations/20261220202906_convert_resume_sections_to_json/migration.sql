/*
  Migration: Move resume sections into JSON fields.
*/

-- Drop old foreign keys
ALTER TABLE "PersonalInfo"
DROP CONSTRAINT "PersonalInfo_resumeId_fkey";

ALTER TABLE "WorkExperience"
DROP CONSTRAINT "WorkExperience_resumeId_fkey";

-- Add the new JSON columns
ALTER TABLE "Resume"
ADD COLUMN "personalInfo" JSONB,
ADD COLUMN "workExperiences" JSONB;

-- Copy personal information into Resume
UPDATE "Resume" AS r
SET "personalInfo" = (
  SELECT jsonb_build_object(
    'firstName', p."firstName",
    'lastName', p."lastName",
    'email', p."email",
    'phone', p."phone",
    'profession', p."profession"
  )
  FROM "PersonalInfo" AS p
  WHERE p."resumeId" = r."id"
);

-- Copy work experiences into Resume
UPDATE "Resume" AS r
SET "workExperiences" = COALESCE(
  (
    SELECT jsonb_agg(
      jsonb_build_object(
        'id', w."id",
        'jobTitle', w."jobTitle",
        'company', w."company",
        'startDate', w."startDate",
        'endDate', w."endDate",
        'description', w."description",
        'location', w."location"
      )
      ORDER BY w."createdAt", w."id"
    )
    FROM "WorkExperience" AS w
    WHERE w."resumeId" = r."id"
  ),
  '[]'::jsonb
);

-- Remove the old tables
DROP TABLE "PersonalInfo";
DROP TABLE "WorkExperience";
-- CreateEnum
CREATE TYPE "ExerciseType" AS ENUM ('WEIGHT', 'BODYWEIGHT', 'CARDIO');

-- CreateEnum
CREATE TYPE "MeasurementMode" AS ENUM ('WEIGHT_AND_REPETITION', 'BODYWEIGHT_AND_REPETITION', 'DURATION', 'DISTANCE_AND_DURATION');

-- CreateEnum
CREATE TYPE "BodyPart" AS ENUM ('SHOULDER', 'ARM', 'CHEST', 'BACK', 'ABS', 'LOWER_BODY', 'ENDURANCE');

-- CreateTable
CREATE TABLE "Exercise" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "ExerciseType" NOT NULL,
    "measurementMode" "MeasurementMode" NOT NULL,
    "isSystem" BOOLEAN NOT NULL DEFAULT false,
    "userId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Exercise_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExerciseTarget" (
    "exerciseId" TEXT NOT NULL,
    "bodyPart" "BodyPart" NOT NULL,

    CONSTRAINT "ExerciseTarget_pkey" PRIMARY KEY ("exerciseId","bodyPart")
);

-- CreateIndex
CREATE INDEX "Exercise_type_idx" ON "Exercise"("type");

-- CreateIndex
CREATE INDEX "Exercise_isSystem_idx" ON "Exercise"("isSystem");

-- CreateIndex
CREATE UNIQUE INDEX "Exercise_userId_name_key" ON "Exercise"("userId", "name");

-- CreateIndex
CREATE INDEX "ExerciseTarget_bodyPart_idx" ON "ExerciseTarget"("bodyPart");

-- AddForeignKey
ALTER TABLE "Exercise" ADD CONSTRAINT "Exercise_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExerciseTarget" ADD CONSTRAINT "ExerciseTarget_exerciseId_fkey" FOREIGN KEY ("exerciseId") REFERENCES "Exercise"("id") ON DELETE CASCADE ON UPDATE CASCADE;

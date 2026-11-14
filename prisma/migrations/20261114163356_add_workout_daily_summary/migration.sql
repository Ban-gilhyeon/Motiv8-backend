-- CreateTable
CREATE TABLE "WorkoutDailySummary" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "activityDate" DATE NOT NULL,
    "sessionCount" INTEGER NOT NULL DEFAULT 0,
    "completedSetCount" INTEGER NOT NULL DEFAULT 0,
    "totalElapsedSeconds" INTEGER NOT NULL DEFAULT 0,
    "intensity" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorkoutDailySummary_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "WorkoutDailySummary_userId_activityDate_idx" ON "WorkoutDailySummary"("userId", "activityDate");

-- CreateIndex
CREATE UNIQUE INDEX "WorkoutDailySummary_userId_activityDate_key" ON "WorkoutDailySummary"("userId", "activityDate");

-- AddForeignKey
ALTER TABLE "WorkoutDailySummary" ADD CONSTRAINT "WorkoutDailySummary_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

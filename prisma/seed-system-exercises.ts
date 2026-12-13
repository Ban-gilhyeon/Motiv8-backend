import "dotenv/config";
import { Client } from "pg";

const db = new Client({ connectionString: process.env.DATABASE_URL });

const BodyPart = { SHOULDER: "SHOULDER", ARM: "ARM", CHEST: "CHEST", BACK: "BACK", ABS: "ABS", LOWER_BODY: "LOWER_BODY", ENDURANCE: "ENDURANCE" } as const;
const ExerciseType = { WEIGHT: "WEIGHT", BODYWEIGHT: "BODYWEIGHT", CARDIO: "CARDIO" } as const;
const MeasurementMode = { WEIGHT_AND_REPETITION: "WEIGHT_AND_REPETITION", BODYWEIGHT_AND_REPETITION: "BODYWEIGHT_AND_REPETITION", DURATION: "DURATION" } as const;

type SeedExercise = {
  name: string;
  targets: BodyPart[];
  type?: ExerciseType;
  measurementMode?: MeasurementMode;
};

const weight = (name: string, targets: BodyPart[]): SeedExercise => ({ name, targets });
const bodyweight = (name: string, targets: BodyPart[]): SeedExercise => ({ name, targets, type: ExerciseType.BODYWEIGHT, measurementMode: MeasurementMode.BODYWEIGHT_AND_REPETITION });
const duration = (name: string, targets: BodyPart[]): SeedExercise => ({ name, targets, type: ExerciseType.CARDIO, measurementMode: MeasurementMode.DURATION });

const exercises: SeedExercise[] = [
  weight("덤벨 숄더 프레스", [BodyPart.SHOULDER]), weight("덤벨 레터럴 레이즈", [BodyPart.SHOULDER]),
  weight("덤벨 프론트 레이즈", [BodyPart.SHOULDER]), weight("벤트 오버 레터럴 레이즈", [BodyPart.SHOULDER]),
  weight("숄더 프레스 머신", [BodyPart.SHOULDER]), weight("스미스 머신 오버헤드 프레스", [BodyPart.SHOULDER]),
  weight("오버헤드 프레스", [BodyPart.SHOULDER]), weight("케이블 레터럴 레이즈", [BodyPart.SHOULDER]),
  weight("케이블 프론트 레이즈", [BodyPart.SHOULDER]), weight("페이스 풀", [BodyPart.SHOULDER]),
  weight("바벨 업라이트 로우", [BodyPart.SHOULDER]), weight("아놀드 프레스", [BodyPart.SHOULDER]),
  weight("인클라인 덤벨 리어 레터럴 레이즈", [BodyPart.SHOULDER]),
  weight("펙 덱 리어 델트", [BodyPart.SHOULDER]),
  weight("덤벨 바이셉 컬", [BodyPart.ARM]), weight("덤벨 해머 컬", [BodyPart.ARM]),
  weight("덤벨 트라이셉 익스텐션", [BodyPart.ARM]), weight("바벨 바이셉 컬", [BodyPart.ARM]),
  weight("라잉 바벨 트라이셉 익스텐션", [BodyPart.ARM]), weight("원 암 덤벨 트라이셉 익스텐션", [BodyPart.ARM]),
  weight("이지바 바이셉 컬", [BodyPart.ARM]), weight("케이블 바이셉 컬", [BodyPart.ARM]),
  weight("케이블 트라이셉 푸쉬다운", [BodyPart.ARM]), weight("프리처 컬 머신", [BodyPart.ARM]),
  weight("덤벨 리스트 컬", [BodyPart.ARM]), weight("인클라인 덤벨 컬", [BodyPart.ARM]),
  weight("인클라인 덤벨 해머 컬", [BodyPart.ARM]), weight("컨센트레이션 컬", [BodyPart.ARM]),
  weight("케이블 로프 트라이셉 익스텐션", [BodyPart.ARM]), weight("케이블 해머 컬", [BodyPart.ARM]), weight("바벨 트라이셉 익스텐션", [BodyPart.ARM]),
  bodyweight("딥스", [BodyPart.CHEST, BodyPart.ARM]), bodyweight("어시스트 딥스", [BodyPart.CHEST, BodyPart.ARM]),
  weight("덤벨 벤치 프레스", [BodyPart.CHEST]), weight("덤벨 플라이", [BodyPart.CHEST]),
  weight("벤치 프레스", [BodyPart.CHEST]), weight("스미스 머신 벤치 프레스", [BodyPart.CHEST]), weight("스미스 머신 스쿼트", [BodyPart.LOWER_BODY]),
  weight("인클라인 덤벨 벤치 프레스", [BodyPart.CHEST]), weight("인클라인 벤치 프레스", [BodyPart.CHEST]),
  weight("인클라인 스미스 머신 벤치 프레스", [BodyPart.CHEST]), weight("인클라인 체스트 프레스 머신", [BodyPart.CHEST]),
  bodyweight("인클라인 푸쉬업", [BodyPart.CHEST]), weight("체스트 프레스 머신", [BodyPart.CHEST]),
  weight("펙 플라이 머신", [BodyPart.CHEST]), bodyweight("푸쉬업", [BodyPart.CHEST]),
  weight("인클라인 덤벨 플라이", [BodyPart.CHEST]), weight("디클라인 체스트 프레스 머신", [BodyPart.CHEST]), weight("케이블 크로스오버", [BodyPart.CHEST]),
  bodyweight("디클라인 푸쉬업", [BodyPart.CHEST]), weight("해머 벤치 프레스", [BodyPart.CHEST]),
  weight("해머스트렝스 인클라인 체스트 프레스", [BodyPart.CHEST]), weight("해머스트렝스 체스트 프레스", [BodyPart.CHEST]),
  bodyweight("니 푸쉬업", [BodyPart.CHEST]), bodyweight("벤치 딥스", [BodyPart.CHEST, BodyPart.ARM]),
  weight("덤벨 데드리프트", [BodyPart.BACK, BodyPart.LOWER_BODY]), weight("데드리프트", [BodyPart.BACK, BodyPart.LOWER_BODY]), weight("덤벨 로우", [BodyPart.BACK]),
  weight("랫 풀다운", [BodyPart.BACK]), weight("루마니안 데드리프트", [BodyPart.BACK, BodyPart.LOWER_BODY]),
  weight("바벨 로우", [BodyPart.BACK]), weight("시티드 로우 머신", [BodyPart.BACK]),
  weight("시티드 케이블 로우", [BodyPart.BACK]), weight("암 풀다운", [BodyPart.BACK]),
  bodyweight("어시스트 풀 업", [BodyPart.BACK]), bodyweight("풀 업", [BodyPart.BACK]),
  weight("원 암 덤벨 로우", [BodyPart.BACK]), weight("인클라인 로우", [BodyPart.BACK]),
  weight("랫 풀다운 머신", [BodyPart.BACK]), weight("케틀벨 데드리프트", [BodyPart.BACK, BodyPart.LOWER_BODY]),
  weight("백 익스텐션", [BodyPart.BACK, BodyPart.LOWER_BODY]), weight("하이 로우 머신", [BodyPart.BACK]), bodyweight("플로어 트라이셉 딥스", [BodyPart.ARM]),
  weight("덤벨 풀오버", [BodyPart.BACK, BodyPart.CHEST]), weight("바벨 스티프 레그 데드리프트", [BodyPart.BACK, BodyPart.LOWER_BODY]),
  bodyweight("마운틴 클라이머", [BodyPart.ABS, BodyPart.ENDURANCE]), bodyweight("바이시클 크런치", [BodyPart.ABS]),
  bodyweight("레그 레이즈", [BodyPart.ABS]), bodyweight("크런치", [BodyPart.ABS]),
  bodyweight("플랭크", [BodyPart.ABS]), bodyweight("캡틴스 체어 레그 레이즈", [BodyPart.ABS]),
  bodyweight("크로스 바디 크런치", [BodyPart.ABS]), bodyweight("크로스오버 토터치", [BodyPart.ABS]),
  duration("크로스오버 토터치 스트레칭", [BodyPart.ABS]), bodyweight("플러터 킥", [BodyPart.ABS]),
  bodyweight("케이블 크런치", [BodyPart.ABS]), bodyweight("데드 벅", [BodyPart.ABS]),
  bodyweight("디클라인 크런치", [BodyPart.ABS]), bodyweight("행잉 레그 레이즈", [BodyPart.ABS]),
  bodyweight("힐 터치 크런치", [BodyPart.ABS]), bodyweight("크런치 머신", [BodyPart.ABS]),
  bodyweight("프론트 킥", [BodyPart.ABS, BodyPart.ENDURANCE]), bodyweight("레그 레이즈", [BodyPart.ABS]),
  weight("고블릿 스쿼트", [BodyPart.LOWER_BODY]), weight("덤벨 런지", [BodyPart.LOWER_BODY]),
  weight("덤벨 스티프 레그 데드리프트", [BodyPart.LOWER_BODY]), weight("레그 익스텐션", [BodyPart.LOWER_BODY]),
  weight("레그 컬", [BodyPart.LOWER_BODY]), weight("레그 프레스", [BodyPart.LOWER_BODY]),
  weight("바벨 스쿼트", [BodyPart.LOWER_BODY]), weight("바벨 런지", [BodyPart.LOWER_BODY]),
  weight("바벨 와이드 스쿼트", [BodyPart.LOWER_BODY]), weight("바벨 힙 쓰러스트", [BodyPart.LOWER_BODY]),
  bodyweight("스쿼트", [BodyPart.LOWER_BODY]), weight("와이드 스쿼트", [BodyPart.LOWER_BODY]),
  weight("시티드 레그 프레스", [BodyPart.LOWER_BODY]), bodyweight("글루트 킥 백", [BodyPart.LOWER_BODY]),
  weight("덤벨 불가리안 스플릿 스쿼트", [BodyPart.LOWER_BODY]), weight("덤벨 사이드 밴드", [BodyPart.LOWER_BODY]),
  weight("덤벨 스모 스쿼트", [BodyPart.LOWER_BODY]), weight("덤벨 스쿼트", [BodyPart.LOWER_BODY]),
  bodyweight("크로스 런지", [BodyPart.LOWER_BODY]), bodyweight("백 런지", [BodyPart.LOWER_BODY]),
  weight("힙 어덕션 머신", [BodyPart.LOWER_BODY]), weight("힙 어브덕션 머신", [BodyPart.LOWER_BODY]), weight("핵 스쿼트 머신", [BodyPart.LOWER_BODY]),
  bodyweight("힙 모빌리티 스트레칭", [BodyPart.LOWER_BODY]), bodyweight("힙 쓰러스트", [BodyPart.LOWER_BODY]),
  weight("힙 쓰러스트 머신", [BodyPart.LOWER_BODY]), bodyweight("힙 어브덕션", [BodyPart.LOWER_BODY]),
  bodyweight("힙 익스텐션", [BodyPart.LOWER_BODY]),
];

async function main(): Promise<void> {
  await db.connect();
  const uniqueExercises = [...new Map(exercises.map((exercise) => [exercise.name, exercise])).values()];

  for (const exercise of uniqueExercises) {
    const type = exercise.type ?? ExerciseType.WEIGHT;
    const measurementMode = exercise.measurementMode ?? MeasurementMode.WEIGHT_AND_REPETITION;
    const existing = await db.query<{ id: string }>('SELECT "id" FROM "Exercise" WHERE "name" = $1 AND "isSystem" = true AND "userId" IS NULL LIMIT 1', [exercise.name]);

    if (existing.rowCount) {
      const exerciseId = existing.rows[0].id;
      await db.query("BEGIN");
      await db.query('DELETE FROM "ExerciseTarget" WHERE "exerciseId" = $1', [exerciseId]);
      await db.query('UPDATE "Exercise" SET "type" = $1, "measurementMode" = $2, "updatedAt" = NOW() WHERE "id" = $3', [type, measurementMode, exerciseId]);
      for (const bodyPart of exercise.targets) await db.query('INSERT INTO "ExerciseTarget" ("exerciseId", "bodyPart") VALUES ($1, $2)', [exerciseId, bodyPart]);
      await db.query("COMMIT");
      continue;
    }

    const created = await db.query<{ id: string }>('INSERT INTO "Exercise" ("id", "name", "type", "measurementMode", "isSystem", "createdAt", "updatedAt") VALUES (gen_random_uuid(), $1, $2, $3, true, NOW(), NOW()) RETURNING "id"', [exercise.name, type, measurementMode]);
    for (const bodyPart of exercise.targets) await db.query('INSERT INTO "ExerciseTarget" ("exerciseId", "bodyPart") VALUES ($1, $2)', [created.rows[0].id, bodyPart]);
  }

  console.log(`시스템 운동 ${uniqueExercises.length}개를 등록했습니다.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => db.end());

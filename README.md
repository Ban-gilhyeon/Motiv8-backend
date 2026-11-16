# Motiv8 백엔드

Motiv8은 운동 기록을 바탕으로 사용자의 지속적인 운동을 돕는 동기부여형 운동 관리 서비스다.

사용자가 운동 루틴과 기록을 저장하면 운동 일지, 부위별 통계, 캐릭터 변화, 운동 추천과 알림으로 연결하는 것을 목표로 한다. 현재는 웹 클라이언트와 연동할 수 있는 운동 기록 MVP 백엔드를 구현하고 있으며, 이후 모바일 앱에서도 재사용할 수 있는 API 구조를 지향한다.

## 프로젝트 목표

- 운동 결과를 캐릭터 변화로 시각화해 지속적인 운동을 유도한다.
- 운동 방식과 타겟 부위를 기준으로 기록을 구조화한다.
- 일별·월별 운동 일지와 부위별 운동량을 제공한다.
- 사용자 목표와 부족한 부위를 기반으로 운동 추천을 제공한다.
- 웹과 모바일 클라이언트가 함께 사용할 수 있는 백엔드 API를 설계한다.
- 기능 확장과 유지보수를 고려해 도메인 중심 구조를 적용한다.

## 주요 도메인

- 인증: 회원가입, 로그인, Access Token·Refresh Token 기반 인증
- 사용자: 사용자 프로필과 신체 정보
- 운동: 운동 종목, 운동 방식, 타겟 부위
- 운동 기록: 루틴, 세트, 반복 횟수, 무게, 시간
- 운동 일지: 날짜별 기록과 월별 달력 조회
- 캐릭터: 운동량에 따른 단계와 외형 변화
- 추천: 목표와 부위별 운동량을 기반으로 한 운동 추천
- 알림: 운동 리마인드, 목표 달성, 부족한 부위 알림
- 소셜: 친구 추가와 운동 기록 비교·경쟁

## 현재 구현 범위

### 인증·프로필

- 회원가입·로그인·로그아웃
- Access Token·Refresh Token 발급 및 회전
- Bearer Header 기반 인증과 사용자 소유권 검증
- 사용자별 Profile 조회
- 운동 완료 기반 경험치·레벨·타겟 부위 스탯 갱신

### 운동 기록

- 시스템·사용자 운동 종목 CRUD
- 웨이트·맨몸·유산소 운동 유형별 입력 검증
- 루틴 CRUD 및 운동별 세트 목표 설정
- 루틴 기반 Workout Session 생성
- 세트별 실제 무게·반복·시간·거리 저장
- 프론트 타이머 기반 운동 시간 저장
- 모든 세트 완료 후 운동 세션 완료
- 운동 완료 이벤트 기반 일별 요약 및 프로필 성장 갱신
- 월별 달력·잔디 조회
- 날짜별 운동 세션·운동 종목·세트 상세 조회

## API 개요

인증이 필요한 API는 다음 헤더를 사용한다.

```http
Authorization: Bearer {accessToken}
```

| 영역 | 메서드 | 경로 | 설명 |
|---|---|---|---|
| 인증 | `POST` | `/api/v1/auth/signup` | 회원가입 |
| 인증 | `POST` | `/api/v1/auth/login` | 로그인 |
| 인증 | `POST` | `/api/v1/auth/refresh` | Access Token 갱신 |
| 인증 | `POST` | `/api/v1/auth/logout` | Refresh Token 폐기 |
| 인증 | `GET` | `/api/v1/auth/me` | 현재 사용자 조회 |
| 프로필 | `GET` | `/api/v1/profile` | 경험치·레벨·스탯 조회 |
| 운동 | `GET/POST` | `/api/v1/exercises` | 운동 종목 조회·생성 |
| 운동 | `GET/PATCH/DELETE` | `/api/v1/exercises/:id` | 운동 종목 상세·수정·삭제 |
| 루틴 | `GET/POST` | `/api/v1/routines` | 루틴 조회·생성 |
| 루틴 | `GET/PATCH/DELETE` | `/api/v1/routines/:id` | 루틴 상세·수정·삭제 |
| 세션 | `POST` | `/api/v1/workout-sessions` | 루틴으로 운동 시작 |
| 세션 | `GET` | `/api/v1/workout-sessions/:id` | 진행 세션 조회 |
| 세션 | `PATCH` | `/api/v1/workout-sessions/:sessionId/sets/:setId` | 세트 수행값 저장 |
| 세션 | `POST` | `/api/v1/workout-sessions/:id/complete` | 운동 세션 완료 |
| 일지 | `GET` | `/api/v1/workout-calendar?year=YYYY&month=MM` | 월별 운동 요약 |
| 일지 | `GET` | `/api/v1/workout-calendar/:date` | 날짜별 운동 상세 |

날짜 상세 API는 총 운동 시간, 세션 목록, 운동 종목별 세트 수행값을 반환한다. 운동이 없는 날짜는 빈 세션 목록과 `0`초를 반환한다.

## 기술 스택

| 구분 | 기술 |
|---|---|
| 런타임 | Node.js |
| 언어 | TypeScript |
| 프레임워크 | NestJS |
| API | REST API |
| ORM | Prisma |
| 데이터베이스 | PostgreSQL |
| 인증 | Passport, JWT, Argon2 |
| 입력 검증 | class-validator, class-transformer |
| 테스트 | Jest, Supertest |
| 코드 품질 | Prettier, oxlint |
| 관측성 | 추후 별도 로그·모니터링 도구 검토 |

## 구조 방향

도메인 규칙을 중심으로 `Presentation → Application → Domain` 흐름을 구성한다. 데이터베이스와 외부 기술은 Infrastructure에서 담당하고, Application과 Domain이 구체적인 저장 기술에 직접 의존하지 않도록 Port와 Adapter를 활용한다.

각 도메인은 기능 단위로 분리하며, Service는 유스케이스의 흐름을 조율하고 세부 책임은 Component 또는 Domain Entity가 담당한다. 모듈 간 강한 결합을 피하기 위해 우선 동기 호출을 사용하고, 알림·통계·캐릭터 갱신처럼 결합도를 낮출 수 있는 작업은 이벤트 기반 처리를 검토한다.

## 인증 방향

- Access Token은 짧은 만료 시간을 사용한다.
- Refresh Token은 더 긴 만료 시간을 사용한다.
- Refresh Token 원문은 저장하지 않고 해시값과 만료·폐기 정보를 저장한다.
- 클라이언트는 앱 전환을 고려해 토큰을 `Authorization` 헤더로 전달한다.
- 인증이 필요한 API는 NestJS Guard에서 토큰을 검증한다.

## 개발 명령어

```bash
npm install
npm run start:dev
npm test
npm run build
npm run lint
```

Prisma Migration을 적용한 뒤 개발 서버를 실행한다.

```bash
npx prisma migrate deploy
npx prisma generate
npm run start:dev
```

## 환경변수

`.env.example`을 참고해 로컬 `.env`를 작성한다. `.env`에는 데이터베이스 비밀번호와 JWT 비밀키를 저장하며 Git에 커밋하지 않는다.

```env
DATABASE_URL="postgresql://사용자:비밀번호@localhost:5432/motiv8?schema=public"
JWT_ACCESS_SECRET="16자 이상의 Access Token 비밀키"
JWT_REFRESH_SECRET="16자 이상의 Refresh Token 비밀키"
APP_TIMEZONE="Asia/Seoul"
```

## 문서

상세한 도메인 요구사항과 구현 규칙은 [`AGENTS.md`](AGENTS.md)와 [`.codex/`](.codex/) 문서를 확인한다.

- 도메인 요구사항: `.codex/domain/`
- 아키텍처 규칙: `.codex/architecture/`
- 저장소·Prisma 규칙: `.codex/persistence/`
- 운영·로그·예외 처리: `.codex/operation/`
- 포트폴리오 기록: `.codex/portfolio/`

현재 검증 기준은 `npm run build`, `npm test -- --runInBand`, `npm run lint`와 로컬 API 호출이다. 운영 배포 전에는 Docker, HTTPS, 외부 PostgreSQL, 백업과 모니터링 구성을 추가한다.

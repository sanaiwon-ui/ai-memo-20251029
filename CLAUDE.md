# 메모 앱 - Supabase 마이그레이션 완료

## 프로젝트 개요
이 프로젝트는 로컬 스토리지 기반 메모 앱에서 Supabase 데이터베이스로 성공적으로 마이그레이션되었습니다.

## 주요 변경사항

### 1. 데이터베이스 구조
- **테이블**: `public.memos`
- **컬럼**:
  - `id` (UUID, Primary Key)
  - `title` (TEXT)
  - `content` (TEXT)
  - `category` (TEXT)
  - `tags` (TEXT[])
  - `created_at` (TIMESTAMPTZ)
  - `updated_at` (TIMESTAMPTZ)

### 2. 추가된 파일들

#### 환경변수
- `.env.local` - Supabase 연결 정보 (Git에서 제외됨)
- `.env.example` - 환경변수 템플릿

#### Supabase 클라이언트
- `src/lib/supabase/client.ts` - 클라이언트 사이드 Supabase 클라이언트
- `src/lib/supabase/server.ts` - 서버 사이드 Supabase 클라이언트
- `src/lib/supabase/database.types.ts` - TypeScript 타입 정의

#### 서버 액션
- `src/actions/memos.ts` - 메모 CRUD 서버 액션
  - `getMemos()` - 모든 메모 조회
  - `getMemoById(id)` - 특정 메모 조회
  - `createMemo(formData)` - 메모 생성
  - `updateMemo(id, formData)` - 메모 수정
  - `deleteMemo(id)` - 메모 삭제
  - `getMemosByCategory(category)` - 카테고리별 조회
  - `searchMemos(query)` - 메모 검색
  - `clearAllMemos()` - 모든 메모 삭제

#### 유틸리티
- `src/utils/seedSupabase.ts` - Supabase 시드 데이터 관리
  - `seedSupabaseData()` - 샘플 데이터 삽입
  - `clearSupabaseData()` - 모든 데이터 삭제
  - `resetSupabaseData()` - 데이터 리셋

### 3. 수정된 파일
- `src/hooks/useMemos.ts` - 서버 액션을 사용하도록 업데이트
- `package.json` - @supabase/supabase-js 의존성 추가

### 4. 기존 파일 (레거시)
다음 파일들은 더 이상 사용되지 않지만 참고용으로 보존되었습니다:
- `src/utils/localStorage.ts` - 로컬 스토리지 유틸리티 (더 이상 사용 안 함)
- `src/utils/seedData.ts` - 로컬 스토리지 시드 데이터 (더 이상 사용 안 함)

## 환경 설정

### 필수 환경변수
`.env.local` 파일을 생성하고 다음 변수를 설정하세요:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### Supabase 프로젝트 설정
1. Supabase CLI 설치: `npm install -g supabase`
2. 로그인: `supabase login`
3. 프로젝트 연결: `supabase link --project-ref your-project-ref`

## 데이터베이스 특징

### 자동 타임스탬프
- `created_at`은 레코드 생성 시 자동 설정
- `updated_at`은 레코드 수정 시 트리거를 통해 자동 업데이트

### Row Level Security (RLS)
- 모든 사용자에게 읽기/쓰기 권한 부여 (개발 환경용)
- 프로덕션 환경에서는 인증 기반 정책으로 변경 권장

### 인덱스
- `category` 인덱스 (빠른 카테고리 필터링)
- `created_at` 인덱스 (빠른 정렬)
- `tags` GIN 인덱스 (배열 검색 최적화)

## 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 빌드
npm run build

# 린트
npm run lint

# 테스트
npm run test
```

## 시드 데이터
초기 샘플 데이터 6개가 데이터베이스에 삽입되어 있습니다:
- 프로젝트 회의 준비 (work)
- React 18 새로운 기능 학습 (study)
- 새로운 앱 아이디어: 습관 트래커 (idea)
- 주말 여행 계획 (personal)
- 독서 목록 (personal)
- 성능 최적화 아이디어 (idea)

## 다음 단계 (선택사항)

### 인증 추가
Supabase Auth를 활용하여 사용자 인증을 추가할 수 있습니다:
- 회원가입/로그인 기능
- 사용자별 메모 격리 (RLS 정책 수정)
- 프로필 관리

### 실시간 기능
Supabase Realtime을 활용하여 실시간 동기화 기능 추가:
```typescript
const subscription = supabase
  .channel('memos')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'memos' },
    (payload) => {
      console.log('Change received!', payload)
    }
  )
  .subscribe()
```

### 성능 최적화
- React Query나 SWR을 사용한 캐싱
- 페이지네이션 구현
- 무한 스크롤

### 추가 기능
- 메모 공유 기능
- 첨부파일 지원 (Supabase Storage)
- 메모 내보내기/가져오기
- 북마크/즐겨찾기
- 협업 기능

## 기술 스택
- **프레임워크**: Next.js 15.4.4
- **데이터베이스**: Supabase (PostgreSQL)
- **UI**: React 19, Tailwind CSS
- **마크다운 에디터**: @uiw/react-md-editor
- **AI**: Google Gemini API (요약 기능)
- **언어**: TypeScript

## 트러블슈팅

### 환경변수가 인식되지 않을 때
- Next.js 개발 서버를 재시작하세요: `npm run dev`
- `.env.local` 파일이 프로젝트 루트에 있는지 확인

### 데이터베이스 연결 오류
- Supabase 프로젝트가 활성 상태인지 확인
- URL과 anon key가 올바른지 확인
- RLS 정책이 올바르게 설정되어 있는지 확인

### 타입 오류
- TypeScript 타입을 재생성: Supabase CLI 사용
```bash
supabase gen types typescript --local > src/lib/supabase/database.types.ts
```

## 라이선스
MIT


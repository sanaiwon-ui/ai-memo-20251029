# 📝 메모 앱 (Memo App)

**핸즈온 실습용 Next.js 메모 애플리케이션 (Supabase 버전)**

~~LocalStorage 기반~~에서 **Supabase 데이터베이스**로 성공적으로 마이그레이션된 완전한 CRUD 기능을 갖춘 메모 앱입니다. MCP 연동 및 GitHub PR 생성 실습의 기반이 되는 프로젝트입니다.

## 🚀 주요 기능

- ✅ 메모 생성, 읽기, 수정, 삭제 (CRUD)
- 📂 카테고리별 메모 분류 (개인, 업무, 학습, 아이디어, 기타)
- 🏷️ 태그 시스템으로 메모 태깅
- 🔍 제목, 내용, 태그 기반 실시간 검색
- 📱 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 💾 **Supabase PostgreSQL 데이터베이스 연동**
- 🔄 서버 액션을 활용한 데이터 관리
- 🎨 모던한 UI/UX with Tailwind CSS
- 🤖 AI 요약 기능 (Google Gemini API)

## 🛠 기술 스택

- **Framework**: Next.js 15.4.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Supabase (PostgreSQL)
- **State Management**: React Hooks + Server Actions
- **AI**: Google Gemini API
- **Package Manager**: npm

## 📦 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

`.env.local` 파일을 프로젝트 루트에 생성하고 다음 내용을 추가하세요:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Google Gemini API (Optional - for AI summary feature)
GEMINI_API_KEY=your-gemini-api-key
```

**Supabase 프로젝트 설정:**
1. [Supabase](https://supabase.com)에서 프로젝트 생성
2. Project Settings → API에서 URL과 anon key 복사
3. `.env.local`에 붙여넣기

### 3. Supabase CLI 설정 (선택사항)

```bash
# Supabase CLI 설치
npm install -g supabase

# 로그인
supabase login

# 프로젝트 연결
supabase link --project-ref your-project-ref
```

### 4. 개발 서버 실행

```bash
npm run dev
```

### 5. 브라우저 접속

```
http://localhost:3000
```

## 📁 프로젝트 구조

```
memo-app/
├── src/
│   ├── app/
│   │   ├── globals.css          # 글로벌 스타일
│   │   ├── layout.tsx           # 루트 레이아웃
│   │   └── page.tsx             # 메인 페이지
│   ├── components/
│   │   ├── MemoForm.tsx         # 메모 생성/편집 폼
│   │   ├── MemoItem.tsx         # 개별 메모 카드
│   │   ├── MemoList.tsx         # 메모 목록 및 필터
│   │   └── MemoViewer.tsx       # 메모 상세 뷰어
│   ├── hooks/
│   │   └── useMemos.ts          # 메모 관리 커스텀 훅
│   ├── types/
│   │   └── memo.ts              # 메모 타입 정의
│   ├── lib/
│   │   └── supabase/
│   │       ├── client.ts        # Supabase 클라이언트 (클라이언트용)
│   │       ├── server.ts        # Supabase 클라이언트 (서버용)
│   │       └── database.types.ts # TypeScript 타입 정의
│   ├── actions/
│   │   └── memos.ts             # 서버 액션 (CRUD)
│   └── utils/
│       ├── gemini.ts            # Gemini AI 유틸리티
│       ├── seedSupabase.ts      # Supabase 시드 데이터
│       ├── localStorage.ts      # (레거시) LocalStorage 유틸리티
│       └── seedData.ts          # (레거시) 샘플 데이터
├── .env.local                   # 환경변수 (Git 제외)
├── .env.example                 # 환경변수 예시
├── CLAUDE.md                    # 마이그레이션 상세 문서
└── README.md                    # 프로젝트 문서
```

## 💡 주요 컴포넌트

### MemoItem
- 개별 메모를 카드 형태로 표시
- 편집/삭제 액션 버튼
- 카테고리 배지 및 태그 표시
- 날짜 포맷팅 및 텍스트 클램핑

### MemoForm
- 메모 생성/편집을 위한 모달 폼
- 제목, 내용, 카테고리, 태그 입력
- 태그 추가/제거 기능
- 폼 검증 및 에러 처리

### MemoList
- 메모 목록 그리드 표시
- 실시간 검색 및 카테고리 필터링
- 통계 정보 및 빈 상태 처리
- 반응형 그리드 레이아웃

### MemoViewer
- 마크다운 미리보기
- AI 요약 기능
- 메모 상세 정보 표시

## 📊 데이터베이스 구조

### memos 테이블

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | UUID | Primary Key, 자동 생성 |
| title | TEXT | 메모 제목 |
| content | TEXT | 메모 내용 |
| category | TEXT | 카테고리 |
| tags | TEXT[] | 태그 배열 |
| created_at | TIMESTAMPTZ | 생성 시간 (자동) |
| updated_at | TIMESTAMPTZ | 수정 시간 (자동) |

**인덱스:**
- `category` - 카테고리 필터링 최적화
- `created_at` - 정렬 최적화
- `tags` (GIN) - 배열 검색 최적화

**RLS (Row Level Security):**
- 현재 모든 사용자에게 읽기/쓰기 권한 부여 (개발용)
- 프로덕션에서는 인증 기반 정책 권장

## 📊 데이터 타입

```typescript
interface Memo {
  id: string // UUID
  title: string // 메모 제목
  content: string // 메모 내용
  category: string // 카테고리 (personal, work, study, idea, other)
  tags: string[] // 태그 배열
  createdAt: string // 생성 날짜 (ISO string)
  updatedAt: string // 수정 날짜 (ISO string)
}
```

## 🎯 실습 시나리오

이 프로젝트는 다음 3가지 실습의 기반으로 사용됩니다:

### ✅ 실습 1: Supabase MCP 마이그레이션 (완료)

- ✅ LocalStorage → Supabase 데이터베이스 전환
- ✅ MCP를 통한 자동 스키마 생성
- ✅ 서버 액션을 활용한 데이터 관리
- ✅ 기존 데이터 무손실 마이그레이션

### 실습 2: 기능 확장 + GitHub PR (예정)

- 메모 즐겨찾기 기능 추가
- Cursor Custom Modes로 PR 생성
- 코드 리뷰 및 협업 실습

### 실습 3: Playwright MCP 테스트 (예정)

- E2E 테스트 작성
- 브라우저 자동화 및 시각적 테스트
- 성능 측정 및 리포트

자세한 실습 가이드는 `CLAUDE.md` 또는 강의자료를 참고하세요.

## 🎨 샘플 데이터

앱 첫 실행 시 6개의 샘플 메모가 자동으로 Supabase 데이터베이스에 생성됩니다:

- 프로젝트 회의 준비 (업무)
- React 18 새로운 기능 학습 (학습)
- 새로운 앱 아이디어: 습관 트래커 (아이디어)
- 주말 여행 계획 (개인)
- 독서 목록 (개인)
- 성능 최적화 아이디어 (아이디어)

## 🔧 개발 가이드

### 메모 CRUD 작업

```typescript
// useMemos 훅 사용 예시
const {
  memos, // 필터링된 메모 목록
  loading, // 로딩 상태
  createMemo, // 메모 생성 (async)
  updateMemo, // 메모 수정 (async)
  deleteMemo, // 메모 삭제 (async)
  searchMemos, // 검색
  filterByCategory, // 카테고리 필터링
  refreshMemos, // 메모 새로고침
  stats, // 통계 정보
} = useMemos()

// 메모 생성
const newMemo = await createMemo({
  title: '새 메모',
  content: '내용',
  category: 'personal',
  tags: ['태그1', '태그2'],
})
```

### 서버 액션 직접 사용

```typescript
import { getMemos, createMemo, updateMemo, deleteMemo } from '@/actions/memos'

// 서버 컴포넌트나 서버 액션에서 사용
const memos = await getMemos()
const newMemo = await createMemo(formData)
await updateMemo(id, formData)
await deleteMemo(id)
```

### Supabase 클라이언트 직접 사용

```typescript
import { supabase } from '@/lib/supabase/client'

// 클라이언트 사이드에서 직접 쿼리
const { data, error } = await supabase
  .from('memos')
  .select('*')
  .order('created_at', { ascending: false })
```

## 📜 스크립트

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 시작
npm start

# 린트 체크
npm run lint

# 코드 포맷팅
npm run format

# 포맷팅 체크
npm run format:check

# E2E 테스트
npm run test

# 테스트 (UI 모드)
npm run test:ui
```

## 🚀 배포

### Vercel 배포 (권장)

1. Vercel에 프로젝트 연결
2. 환경변수 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY` (선택사항)
3. 자동 배포

```bash
npm run build
npx vercel --prod
```

### Netlify 배포

```bash
npm run build
# out 폴더를 Netlify에 드래그 앤 드롭
```

## 🔐 보안 고려사항

### 프로덕션 배포 시 RLS 정책 수정

현재 RLS 정책은 개발용으로 모든 사용자에게 권한을 부여합니다. 프로덕션에서는 인증 기반으로 변경하세요:

```sql
-- 인증된 사용자만 본인 메모 읽기
CREATE POLICY "Users can read own memos" ON public.memos
  FOR SELECT USING (auth.uid() = user_id);

-- 인증된 사용자만 메모 생성
CREATE POLICY "Users can create own memos" ON public.memos
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

## 🐛 트러블슈팅

### 환경변수가 인식되지 않을 때
- Next.js 개발 서버 재시작: `npm run dev`
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 환경변수 이름이 `NEXT_PUBLIC_` 접두사로 시작하는지 확인

### 데이터베이스 연결 오류
- Supabase 프로젝트가 활성 상태인지 확인
- URL과 anon key가 올바른지 확인
- RLS 정책 확인

### TypeScript 타입 오류
```bash
# TypeScript 타입 재생성
npx supabase gen types typescript --project-id your-project-id > src/lib/supabase/database.types.ts
```

## 📚 추가 자료

- [Supabase 공식 문서](https://supabase.com/docs)
- [Next.js 공식 문서](https://nextjs.org/docs)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [마이그레이션 상세 문서](./CLAUDE.md)

## 📄 라이선스

MIT License - 학습 및 실습 목적으로 자유롭게 사용 가능합니다.

## 🤝 기여

이 프로젝트는 교육용으로 제작되었습니다. 개선사항이나 버그 리포트는 이슈나 PR로 제출해 주세요.

---

**Made with ❤️ for hands-on workshop**
**Powered by Supabase + Next.js**

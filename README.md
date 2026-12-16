# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의에서 작은 할 일 앱을 직접 만들어 보며 Claude Code 쓰는 법을 배우는 연습용 저장소입니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

아래 순서대로 터미널에서 실행합니다. 환경 변수(`.env`) 설정은 필요 없습니다.

### 1. 필요한 도구 확인

| 도구    | 버전         | 확인 명령 |
| ------- | ------------ | --------- |
| Git     | 아무 버전    | `git -v`  |
| Node.js | 20.9 이상    | `node -v` |
| bun     | 1.3.6 이상   | `bun -v`  |

Node.js가 필요한 이유: `bun dev`는 Next.js를 Node.js로 실행합니다. Next.js 16은 Node.js 20.9 이상을 요구합니다.

bun이 없으면 설치합니다 (macOS·Linux). 설치한 뒤 터미널을 새로 엽니다.

```bash
curl -fsSL https://bun.sh/install | bash
```

Windows 설치 방법은 [bun 공식 문서](https://bun.sh/docs/installation)를 봅니다.

### 2. 저장소 받기

```bash
git clone https://github.com/toy-crane/todo-tutorial1.git
cd todo-tutorial1
```

### 3. 의존성 설치

```bash
bun install
```

### 4. 개발 서버 실행

```bash
bun dev
```

터미널에 `✓ Ready`가 나오면 브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다. 할 일 목록 화면이 보이면 성공입니다.

- 3000번 포트를 다른 프로그램이 쓰고 있으면 Next.js가 다른 포트(예: 3001)로 엽니다. 터미널에 나온 `Local:` 주소를 엽니다.
- 서버를 끄려면 터미널에서 `Ctrl + C`를 누릅니다.

### 5. 테스트·검사 실행 (선택)

개발 서버를 끈 뒤, 또는 새 터미널에서 실행합니다.

```bash
bun run test
```

> `bun test`가 아니라 `bun run test`로 실행합니다. `bun test`는 bun 자체 테스트 실행기를 쓰므로 이 프로젝트의 Vitest 테스트가 제대로 돌지 않습니다.

### 자주 쓰는 스크립트

```bash
bun dev             # 개발 서버 (http://localhost:3000)
bun run test        # Vitest 테스트 1회 실행
bun run test:watch  # 파일이 바뀔 때마다 테스트 다시 실행
bun run lint        # ESLint
bun run typecheck   # tsc --noEmit
bun run format      # Prettier 포맷팅
bun run build       # 프로덕션 빌드
bun run start       # 빌드 결과 실행 (먼저 bun run build 필요)
```

## 레슨별 시작 브랜치

레슨마다 시작 시점의 코드를 `lesson/<레슨 이름>` 브랜치로 제공합니다. 레슨 본문이 안내하는 브랜치로 바꾼 뒤 따라가세요.

```shell
git checkout lesson/claude-md
```

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```

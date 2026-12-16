import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | todo",
  description: "할 일 앱을 사용하는 방법을 안내합니다.",
}

const SECTIONS: { title: string; steps: string[] }[] = [
  {
    title: "할 일 추가",
    steps: [
      "입력 칸에 할 일을 입력합니다.",
      "Enter 키를 누릅니다.",
      "새 할 일이 목록의 맨 위에 나타납니다.",
    ],
  },
  {
    title: "완료 표시",
    steps: [
      "할 일 왼쪽의 체크박스를 누릅니다.",
      "완료한 할 일에는 취소선이 그어집니다.",
      "체크박스를 다시 누르면 완료 표시가 없어집니다.",
    ],
  },
  {
    title: "할 일 수정",
    steps: [
      "할 일의 글자를 두 번 누릅니다.",
      "새 내용을 입력하고 Enter 키를 누릅니다.",
      "수정을 취소하려면 Esc 키를 누릅니다.",
    ],
  },
  {
    title: "할 일 삭제",
    steps: [
      "할 일 오른쪽의 휴지통 버튼을 누릅니다.",
      "완료한 할 일을 한 번에 지우려면 '완료한 일 지우기' 버튼을 누릅니다.",
    ],
  },
  {
    title: "목록 거르기",
    steps: [
      "'전체' 탭을 누르면 모든 할 일이 나타납니다.",
      "'진행중' 탭을 누르면 완료하지 않은 할 일만 나타납니다.",
      "'완료' 탭을 누르면 완료한 할 일만 나타납니다.",
    ],
  },
  {
    title: "저장",
    steps: [
      "할 일은 이 브라우저에 자동으로 저장됩니다.",
      "다른 브라우저나 다른 기기에서는 할 일이 나타나지 않습니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-8 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← 할 일로 돌아가기
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      </div>
      {SECTIONS.map(({ title, steps }) => (
        <section key={title} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ol className="flex list-decimal flex-col gap-1 pl-5 text-sm text-muted-foreground">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  )
}

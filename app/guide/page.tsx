import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "사용법 | todo",
}

const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "할 일 추가",
    items: [
      "입력창에 할 일을 적고 Enter를 누르면 목록에 추가됩니다.",
      "앞뒤 공백만 있는 내용은 추가되지 않습니다.",
      "새 할 일을 추가하면 필터가 '전체'로 돌아갑니다.",
    ],
  },
  {
    title: "완료 표시",
    items: [
      "할 일 왼쪽의 체크박스를 누르면 완료로 표시되고 글자에 취소선이 그어집니다.",
      "다시 누르면 진행중으로 돌아갑니다.",
    ],
  },
  {
    title: "수정",
    items: [
      "할 일 글자를 더블클릭하면 수정할 수 있습니다.",
      "Enter를 누르거나 입력창 밖을 클릭하면 저장됩니다.",
      "Esc를 누르면 수정을 취소합니다. 내용을 모두 지우면 원래 내용이 유지됩니다.",
    ],
  },
  {
    title: "삭제",
    items: [
      "할 일 오른쪽의 휴지통 버튼을 누르면 삭제됩니다.",
      "완료한 일이 있으면 목록 아래에 '완료한 일 지우기' 버튼이 나타나 한 번에 지울 수 있습니다.",
    ],
  },
  {
    title: "필터",
    items: [
      "'전체', '진행중', '완료' 탭으로 보이는 할 일을 고를 수 있습니다.",
    ],
  },
  {
    title: "저장",
    items: [
      "할 일은 지금 쓰는 브라우저에 저장되어, 페이지를 새로 고쳐도 남아 있습니다.",
      "다른 브라우저나 기기에서는 같은 목록이 보이지 않습니다.",
    ],
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <div className="flex flex-col gap-2">
        <Button asChild variant="ghost" size="sm" className="self-start">
          <Link href="/">
            <ArrowLeftIcon />할 일로 돌아가기
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      </div>
      {SECTIONS.map(({ title, items }) => (
        <section key={title} className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">{title}</h2>
          <ul className="flex list-disc flex-col gap-1 pl-5 text-sm text-muted-foreground">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}

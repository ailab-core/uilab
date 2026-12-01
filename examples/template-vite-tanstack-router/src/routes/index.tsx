import { createFileRoute } from "@tanstack/react-router"
import { useTranslation } from "react-i18next"
import { Button } from "uilab-core"

export const Route = createFileRoute("/")({
  component: App,
})

function App() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col justify-center items-center h-[80vh] gap-6">
      <p className="text-3xl font-black">
        {t("homePage.title")}
      </p>
      <p>
        Edit <code className="rounded py-1 px-2 bg-muted text-muted-foreground">src/routes/index.tsx</code> and save to reload.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button
          nativeButton={false}
          render={
            <a href="https://react.dev" target="_blank" rel="noopener noreferrer" />
          }
        >
          Learn React
        </Button>
        <Button
          nativeButton={false}
          render={
            <a href="https://tanstack.com" target="_blank" rel="noopener noreferrer" />
          }
        >
          Learn TanStack
        </Button>
        <Button
          nativeButton={false}
          render={
            <a href="https://ui.ailab.mn" target="_blank" rel="noopener noreferrer" />
          }
        >
          Learn UILab
        </Button>
      </div>
    </div>
  )
}

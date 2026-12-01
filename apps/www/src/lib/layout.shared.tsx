import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { UILabLogo } from "@/components/uilab-logo";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <UILabLogo className="h-5 w-auto" />,
    },
    githubUrl: "https://github.com/ailab-core/uilab",
  };
}

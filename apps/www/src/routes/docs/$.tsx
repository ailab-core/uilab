import browserCollections from "fumadocs-mdx:collections/browser";
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { usePathname } from "fumadocs-core/framework";
import { useFumadocsLoader } from "fumadocs-core/source/client";
import { DocsLayout } from "fumadocs-ui/layouts/spacious";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/spacious/page";
import { Fragment } from "react";
import { LLMCopyButton, ViewOptions } from "@/components/ai/page-actions";
import { getMDXComponents } from "@/components/mdx";
import { baseOptions } from "@/lib/layout.shared";
import {
  getPageImage,
  getPageMarkdownUrl,
  gitConfig,
  shadcnComponentsUrl,
  siteUrl,
} from "@/lib/shared";
import { getPageTreeWithBadges, source } from "@/lib/source";

export const Route = createFileRoute("/docs/$")({
  component: Page,
  loader: async ({ params }) => {
    const slugs = params._splat?.split("/").filter(Boolean) ?? [];
    const componentRedirect = getComponentRedirect(slugs);
    if (componentRedirect)
      throw redirect({ href: componentRedirect, statusCode: 301 });
    const data = await serverLoader({ data: slugs });
    await clientLoader.preload(data.path);
    return data;
  },
  staleTime: Number.POSITIVE_INFINITY,
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const image = `${siteUrl}${loaderData.imageUrl}`;

    return {
      meta: [
        { title: `${loaderData.title} | UILab` },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: loaderData.description },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
    };
  },
});

/**
 * Component pages were removed in favor of the shadcn docs. Send old
 * `/docs/components/<name>` links to the matching shadcn Base UI page.
 */
function getComponentRedirect(slugs: string[]) {
  if (slugs.length !== 2 || slugs[0] !== "components") return;
  if (slugs[1] === "data-list") return "/docs/components#data-list";
  return `${shadcnComponentsUrl}/${slugs[1]}`;
}

const serverLoader = createServerFn({ method: "GET" })
  .validator((slugs: string[]) => slugs)
  .handler(async ({ data: slugs }) => {
    const page = source.getPage(slugs);
    if (!page) throw notFound();

    return {
      path: page.path,
      title: page.data.title,
      description: page.data.description ?? "",
      markdownUrl: getPageMarkdownUrl(page),
      imageUrl: getPageImage(page).url,
      pageTree: await source.serializePageTree(getPageTreeWithBadges()),
    };
  });

const clientLoader = browserCollections.docs.createClientLoader({
  id: "docs",
  component(
    { toc, frontmatter, default: MDX },
    { markdownUrl, path }: { markdownUrl: string; path: string },
  ) {
    return (
      <DocsPage
        toc={toc}
        full={frontmatter.full}
        tableOfContent={{ style: "normal" }}
        tableOfContentPopover={{ style: "normal" }}
      >
        <DocsTitle>{frontmatter.title}</DocsTitle>
        <DocsDescription className="mb-0">
          {frontmatter.description}
        </DocsDescription>
        <div className="flex flex-row items-center gap-2 border-b pb-6">
          <LLMCopyButton markdownUrl={markdownUrl} />
          <ViewOptions
            markdownUrl={markdownUrl}
            githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/apps/www/content/docs/${path}`}
          />
        </div>
        <DocsBody>
          <MDX components={getMDXComponents()} />
        </DocsBody>
      </DocsPage>
    );
  },
});

function Page() {
  const { path, pageTree, markdownUrl } = useFumadocsLoader(
    Route.useLoaderData(),
  );

  // Spacious `DocsPage` keys its <main> on the pathname but keeps the TOC
  // provider mounted. The pathname updates a render after the new page's
  // content, so <main> remounts and the TOC observer is left watching detached
  // headings. Remounting the whole page on the same key keeps them in sync.
  const pathname = usePathname();

  return (
    <DocsLayout {...baseOptions()} tree={pageTree}>
      <Fragment key={pathname}>
        {clientLoader.useContent(path, { markdownUrl, path })}
      </Fragment>
    </DocsLayout>
  );
}

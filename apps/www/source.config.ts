import {
  type RehypeCodeOptions,
  rehypeCode,
  remarkNpm,
} from "fumadocs-core/mdx-plugins";
import {
  defineConfig,
  defineDocs,
  frontmatterSchema,
  metaSchema,
} from "fumadocs-mdx/config";
import { z } from "zod";

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: "content/docs",
  docs: {
    schema: frontmatterSchema.extend({
      isNew: z.boolean().optional(),
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

const rehypeCodeOptions: RehypeCodeOptions = {
  themes: {
    light: "github-light",
    dark: "github-dark",
  },
};

export default defineConfig({
  mdxOptions: {
    // MDX options
    // Images under /public are served by URL; importing them makes Vite warn.
    remarkImageOptions: { useImport: false },
    rehypePlugins: [remarkNpm, [rehypeCode, rehypeCodeOptions]],
  },
});

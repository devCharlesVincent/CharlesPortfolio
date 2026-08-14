import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="mt-10 mb-4 font-display text-2xl font-semibold" {...props} />,
  h3: (props) => <h3 className="mt-8 mb-3 font-display text-xl font-semibold" {...props} />,
  p: (props) => <p className="mb-5 text-base leading-relaxed text-muted" {...props} />,
  ul: (props) => <ul className="mb-5 ml-5 list-disc space-y-2 text-muted" {...props} />,
  ol: (props) => <ol className="mb-5 ml-5 list-decimal space-y-2 text-muted" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  a: (props) => <a className="text-accent-cyan underline underline-offset-4 hover:text-accent-blue" {...props} />,
  code: (props) => (
    <code className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-sm text-accent-cyan" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l-2 border-accent-purple/50 pl-5 text-muted italic"
      {...props}
    />
  ),
};

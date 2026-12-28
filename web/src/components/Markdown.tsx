import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Model output is untrusted. react-markdown ignores raw HTML, and images are blocked
 * because an injected image URL would send data to another server just by rendering.
 */
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        disallowedElements={["img"]}
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noreferrer noopener">
              {children}
            </a>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

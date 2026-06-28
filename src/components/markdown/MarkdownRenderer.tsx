import ReactMarkdown from "react-markdown"
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";

type Props = {
    content: string;
}

export default function MarkdownRenderer({ content }: Props) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
                h1: ({ children }) => (
                    <h1 className="text-3xl font-bold mt-6 mb-4">
                        {children}
                    </h1>
                ),

                h2: ({ children }) => (
                    <h2 className="text-2xl font-semibold mt-5 mb-3">
                        {children}
                    </h2>
                ),

                h3: ({ children }) => (
                    <h3 className="text-xl font-semibold mt-4 mb-2">
                        {children}
                    </h3>
                ),

                p: ({ children }) => (
                    <p className="leading-7 mb-4 text-zinc-200">
                        {children}
                    </p>
                ),

                ul: ({ children }) => (
                    <ul className="list-disc ml-6 mb-4">
                        {children}
                    </ul>
                ),

                ol: ({ children }) => (
                    <ol className="list-decimal ml-6 mb-4">
                        {children}
                    </ol>
                ),

                li: ({ children }) => (
                    <li className="mb-1">
                        {children}
                    </li>
                ),

                blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-emerald-500 pl-4 italic my-4 text-zinc-400">
                        {children}
                    </blockquote>
                ),

                a: ({ href, children }) => (
                    <a
                        href={href}
                        target="_blank"
                        className="text-emerald-400 underline"
                    >
                        {children}
                    </a>
                ),

                table: ({ children }) => (
                    <table className="w-full border border-zinc-700 my-4">
                        {children}
                    </table>
                ),

                th: ({ children }) => (
                    <th className="border border-zinc-700 px-3 py-2 bg-zinc-800">
                        {children}
                    </th>
                ),

                td: ({ children }) => (
                    <td className="border border-zinc-700 px-3 py-2">
                        {children}
                    </td>
                ),

                code(props) {
                    const { children, className } = props;

                    const match = /language-(\w+)/.exec(className || "");

                    if (match) {
                        return (
                            <CodeBlock
                                language={match[1]}
                                value={String(children).replace(/\n$/, "")}
                            />
                        );
                    }

                    return (
                        <code className="bg-zinc-800 rounded px-1 py-0.5 text-emerald-300">
                            {children}
                        </code>
                    );
                },

                pre: ({ children }) => (
                    <pre className="bg-zinc-900 rounded-lg p-2 overflow-auto my-4">
                        {children}
                    </pre>
                ),
            }}
        >
            {content}
        </ReactMarkdown>
    )
}
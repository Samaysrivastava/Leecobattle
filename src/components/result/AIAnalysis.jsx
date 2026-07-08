import { motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Bot } from "lucide-react";

const AIAnalysis = ({ analysis }) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 40,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.6,
            }}
            viewport={{ once: true }}
            className="
        mt-12
        rounded-3xl
        border
        border-violet-500/20
        bg-zinc-900/70
        p-8
        shadow-xl
        backdrop-blur-xl
      "
        >
            {/* Heading */}

            <div className="mb-8 flex items-center gap-3">

                <div
                    className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-violet-600/20
          "
                >
                    <Bot className="text-violet-400" />
                </div>

                <div>

                    <h2 className="text-2xl font-bold">
                        AI Analysis
                    </h2>

                    <p className="text-zinc-400">
                        Generated using Gemini AI
                    </p>

                </div>

            </div>

            {/* Markdown */}

            <div className="space-y-4 text-zinc-300 leading-8">
                <ReactMarkdown
                    components={{
                        h1: ({ children }) => (
                            <h1 className="mb-4 text-3xl font-bold text-violet-400">
                                {children}
                            </h1>
                        ),

                        h2: ({ children }) => (
                            <h2 className="mb-3 mt-8 text-2xl font-semibold text-violet-300">
                                {children}
                            </h2>
                        ),

                        h3: ({ children }) => (
                            <h3 className="mb-2 mt-6 text-xl font-semibold text-violet-300">
                                {children}
                            </h3>
                        ),

                        p: ({ children }) => (
                            <p className="mb-4 text-zinc-300 leading-8">
                                {children}
                            </p>
                        ),

                        ul: ({ children }) => (
                            <ul className="ml-6 list-disc space-y-2">
                                {children}
                            </ul>
                        ),

                        ol: ({ children }) => (
                            <ol className="ml-6 list-decimal space-y-2">
                                {children}
                            </ol>
                        ),

                        li: ({ children }) => (
                            <li className="text-zinc-300">
                                {children}
                            </li>
                        ),

                        strong: ({ children }) => (
                            <strong className="font-bold text-white">
                                {children}
                            </strong>
                        ),

                        code: ({ children }) => (
                            <code className="rounded bg-zinc-800 px-2 py-1 text-violet-300">
                                {children}
                            </code>
                        ),
                    }}
                >
                    {analysis}
                </ReactMarkdown>
            </div>

        </motion.div>
    );
};

export default AIAnalysis;
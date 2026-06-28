import { ChatMessage } from '@/types/chat';
import { Message } from './index';
import { MarkdownRenderer } from "@/components/markdown"

type Props =
    | {
        type: "chat";
        data: {
            messages: ChatMessage[];
        };
    }
    | {
        type: "generate";
        data: {
            text: string;
        };
    }
    | {
        type: "image";
        data: {
            images: string[];
        };
    }
    | {
        type: "vision";
        data: {
            result: string;
        };
    };



export default function AIRenderer({ type, data }: Props) {
    switch (type) {
        case "chat": {
            return (
                <div className="space-y-3">
                    {data.messages.map((msg: any) => (
                        <Message
                            key={msg.id}
                            role={msg.role}
                            parts={msg.parts}
                        />
                    ))}
                </div>

            )
        }

        case "generate":
            return (
                <MarkdownRenderer
                    content={data.text}
                />
            );

        case "image":
            return (
                <div className="grid grid-cols-2 gap-2">
                    {data.images.map((img: string, i: number) => (
                        <img key={i} src={img} className="rounded" alt="Generated Image" />
                    ))}
                </div>
            );


        case "vision":
            return (
                <div className="p-4 text-sm text-zinc-300">
                    {data.result}
                </div>
            );

        default:
            return null;
    }
}

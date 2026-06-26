import { Message } from "./message";

type Props = {
    type: "chat" | "generate" | "image" | "vision";
    data: any;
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
                <div className="p-4 bg-zinc-900 border border-zinc-800 text-sm whitespace-pre-wrap">
                    {data.text}
                </div>
            );

        case "image":
            return (
                <div className="grid grid-cols-2 gap-2">
                    {data.images.map((img: string, i: number) => (
                        <img key={i} src={img} className="rounded" />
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

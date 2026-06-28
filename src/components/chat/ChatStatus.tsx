

type Props = {
    status: string;
    count: number;
}

export default function ChatStatus({ status, count }: Props) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-[9px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                STATUS: {status.toUpperCase()}
            </span>

            <span className="text-[9px] text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">
                MSGS: {count}
            </span>
        </div>
    )
}
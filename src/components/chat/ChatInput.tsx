type Props = {
    value: string;
    onChange: (value: string) => void;
    onSubmit: React.FormEventHandler;
    onStop: () => void;
    onClear: () => void;
    loading: boolean;
};

export default function ChatInput({ value, onChange, onSubmit, onStop, onClear, loading }: Props) {
    return (
        <form onSubmit={onSubmit} className="flex gap-2 bg-zinc-900 p-2 rounded border border-zinc-800">
            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Execute system prompt command query..."
                className="flex-1 bg-transparent p-2 text-xs text-zinc-200 placeholder-zinc-700 focus:outline-none"
            />
            <button
                type="submit"
                disabled={
                    loading ||
                    !value.trim()
                }
                className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-slate-950 font-bold px-4 py-2 rounded text-xs transition-all duration-100"
            >
                EXECUTE
            </button>
            {
                loading && (
                    <button
                        type="button"
                        onClick={onStop}
                    >

                        STOP
                    </button>

                )
            }
            <button
                type="button"
                onClick={onClear}
                className="px-4 py-2 text-sm rounded border border-zinc-700"
            >
                CLEAR
            </button>
        </form>
    )
}
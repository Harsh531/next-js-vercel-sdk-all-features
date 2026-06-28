
type Props = {
    part: any;
  };
  
  export default function ToolPart({
    part,
  }: Props) {
    return (
      <div className="mt-2 rounded border border-emerald-700 bg-zinc-900 p-3">
        <div className="text-xs text-emerald-400">
          {part.type.replace(
            "tool-",
            ""
          )}
        </div>
  
        <pre className="mt-2 text-xs">
          {JSON.stringify(
            part.output,
            null,
            2
          )}
        </pre>
      </div>
    );
  }
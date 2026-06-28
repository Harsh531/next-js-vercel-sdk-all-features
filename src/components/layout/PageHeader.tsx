type PageHeaderProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHeader({
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <header className="py-4 border-b border-zinc-800 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-xl font-bold uppercase tracking-wide text-emerald-400">
          {title}
        </h1>

        {description && (
          <p className="mt-1 text-xs text-zinc-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </header>
  );
}
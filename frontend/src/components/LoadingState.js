function LoadingState() {
  return (
    <div className="rounded-3xl border border-emerald-200 bg-white p-12 shadow-sm">
      <div className="mb-5 flex items-center gap-3 text-slate-600">
        <div className="h-3 w-3 animate-pulse rounded-full bg-[#16a34a]" />
        <p className="text-sm font-medium">Loading Jordan hiking destinations...</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-56 animate-pulse rounded-2xl bg-slate-100" />
      </div>
    </div>
  );
}

export default LoadingState;

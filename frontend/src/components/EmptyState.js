function EmptyState() {
  return (
    <div className="rounded-3xl border border-dashed border-emerald-300 bg-gradient-to-br from-white to-emerald-100 p-14 text-center shadow-sm">
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-200 text-xl text-[#16a34a]">
        🥾
      </div>
      <h3 className="text-xl font-semibold text-slate-900">No hikes added yet</h3>
      <p className="mt-2 text-sm text-slate-500">
        Add your first Jordan hike to start planning your travel adventure.
      </p>
    </div>
  );
}

export default EmptyState;

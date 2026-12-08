export default function ProfileLoading() {
  return (
    <div className="min-h-screen bg-zinc-50 animate-pulse">
      <div className="h-56 sm:h-72 bg-zinc-200" />
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="-mt-16 flex items-end justify-between">
          <div className="h-32 w-32 bg-zinc-300 border-4 border-zinc-50" />
          <div className="flex gap-2 pb-2">
            <div className="h-10 w-32 bg-zinc-300" />
            <div className="h-10 w-24 bg-zinc-200" />
          </div>
        </div>
        <div className="mt-6 space-y-3 max-w-xl">
          <div className="h-9 w-64 bg-zinc-300" />
          <div className="h-5 w-48 bg-zinc-200" />
          <div className="h-4 w-full bg-zinc-200" />
        </div>
      </div>
    </div>
  );
}

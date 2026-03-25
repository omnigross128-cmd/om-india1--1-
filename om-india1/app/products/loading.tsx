export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F7FA]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-[#E8EDF3] border-t-[#29ABE2] animate-spin" />
        <p className="text-[#6B7A8D] font-dm text-sm">Loading...</p>
      </div>
    </div>
  );
}

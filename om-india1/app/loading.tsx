export default function RootLoading() {
  return (
    <div className="min-h-screen bg-[#0D1B2E] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-[#162640] border-t-[#29ABE2] animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full bg-[#29ABE2]/20" />
          </div>
        </div>
        <div className="font-syne font-bold text-white text-sm tracking-widest uppercase">
          OM INDIA
        </div>
        <div className="text-[#29ABE2]/60 font-dm text-xs">Loading...</div>
      </div>
    </div>
  );
}

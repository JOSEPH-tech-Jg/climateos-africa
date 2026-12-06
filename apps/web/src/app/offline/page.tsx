export const metadata = {
  title: "Offline — ClimateOS Africa",
  description: "ClimateOS Africa is offline. Saved data and advice will sync when you reconnect.",
};

export default function OfflinePage() {
  return (
    <main
      id="main-content"
      className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-4 py-10"
    >
      <div className="glass-card !p-6 text-center">
        <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#FFE2A8] text-lg font-bold text-[#1B1030]">
          C
        </div>
        <h1 className="font-display text-2xl font-bold text-white">
          You are offline
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-white/75">
          ClimateOS is saved on your phone. Your changes are queued and will sync
          automatically when you reconnect. Weather advice and the last page you
          opened remain available.
        </p>
        <a href="/" className="pill-btn primary mt-5 inline-flex">
          Try again
        </a>
      </div>
    </main>
  );
}

export default function Loading() {
  return (
    <div className="fixed right-4 top-4 z-[99]" aria-label="Loading">
      <div
        className="h-2 w-2 rounded-full bg-primary opacity-80"
        style={{ animation: "loading-pulse 0.8s ease-in-out infinite" }}
      />
    </div>
  );
}

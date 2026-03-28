export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-bg-secondary relative overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.05) 50%, transparent 100%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.5s linear infinite',
        }}
      />
    </div>
  )
}

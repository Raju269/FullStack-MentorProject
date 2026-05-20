export default function MockUI({ rows = 3 }) {
  return (
    <div className="space-y-2">
      {[...Array(rows)].map((_, i) => (
        <div
          key={i}
          className="h-4 bg-gray-700 rounded animate-pulse"
        />
      ))}
    </div>
  );
}
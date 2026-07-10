export default function SkeletonCard() {
  return (
    <div className="border rounded-xl p-4 shadow animate-pulse">

      <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto"></div>

      <div className="h-6 bg-gray-300 rounded mt-4"></div>

      <div className="h-4 bg-gray-300 rounded mt-3"></div>

      <div className="h-4 bg-gray-300 rounded mt-2"></div>

      <div className="h-4 bg-gray-300 rounded mt-2"></div>

    </div>
  );
}
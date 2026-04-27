export const revalidate = 60; // ISR: 每 60 秒重新验证

export default async function ISRPage() {
  const time = new Date().toISOString();
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">ISR Page</h1>
      <p className="text-lg">Generated at: {time}</p>
      <p className="text-sm text-gray-500 mt-2">This page revalidates every 60 seconds</p>
    </div>
  );
}

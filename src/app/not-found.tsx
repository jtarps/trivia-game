export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl font-bold text-slate-600 mb-4">404</h1>
      <p className="text-xl text-slate-400 mb-8">Page not found</p>
      <a
        href="/"
        className="inline-block px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-colors"
      >
        Back to Home
      </a>
    </div>
  );
}

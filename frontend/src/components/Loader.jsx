// components/Loader.jsx
// A simple loading spinner while data is being fetched.

export default function Loader({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
      <p className="text-sm text-slate-500">{text}</p>
    </div>
  );
}

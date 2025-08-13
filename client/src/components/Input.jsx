export default function Input({ label, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="block mb-1 text-sm text-gray-600">{label}</label>}
      <input
        {...props}
        className="w-full px-3 py-2 rounded-lg border border-black/10 bg-white/70 focus:outline-none focus:ring-2 focus:ring-teal/40"
      />
    </div>
  );
}

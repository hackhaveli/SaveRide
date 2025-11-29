export default function FormSection({ title, children }) {
  return (
    <div className="bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07)] p-6 md:p-8 rounded-2xl space-y-4">
      <h2 className="text-xl font-bold text-text-dark mb-4">{title}</h2>
      {children}
    </div>
  );
}

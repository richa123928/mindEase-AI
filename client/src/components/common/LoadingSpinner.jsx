export default function LoadingSpinner({ size = 'md', text = '' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`${sizes[size]} rounded-full border-3 border-primary-500 border-t-transparent animate-spin`} style={{ borderWidth: 3 }} />
      {text && <p className="text-slate-500 text-sm">{text}</p>}
    </div>
  );
}
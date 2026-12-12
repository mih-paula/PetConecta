export default function Campo({ label, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1 block text-sm font-bold text-brand-blue">
        {label}
      </label>
      {children}
    </div>
  )
}

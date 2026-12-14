export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  const variants = {
    primary:
      'bg-brand-green text-white hover:bg-brand-green-dark focus-visible:ring-brand-gold',
    secondary:
      'border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-white focus-visible:ring-brand-gold',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}


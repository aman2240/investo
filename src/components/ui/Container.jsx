export default function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-[var(--gutter)] ${className}`}>
      {children}
    </div>
  );
}

// Short fade on every page change (disabled with reduced motion via globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade-in">{children}</div>;
}

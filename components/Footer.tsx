// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="py-10 border-t border-zinc-800 text-center text-zinc-500 text-sm">
      <p>© {new Date().getFullYear()} ELU.DEV - Built with Next.js & Tailwind</p>
    </footer>
  );
}
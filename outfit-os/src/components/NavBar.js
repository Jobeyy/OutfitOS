import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between border-b border-text/10 bg-background px-6 py-4">
      <div className="text-xl font-bold text-text">OutfitOS</div>

      <div className="flex items-center gap-4">
        <Link
          className="text-text/70 hover:text-text"
          href="/closet"
        >
          Closet
        </Link>

        <Link
          className="text-text/70 hover:text-text"
          href="/outfits"
        >
          Outfits
        </Link>

        <ThemeToggle />
      </div>
    </nav>
  );
}

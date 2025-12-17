import Image from "next/image";
import Link from "next/link";
import Searchbar from "./Searchbar";
import { Heart, Home, ShoppingCart, ShoppingCartIcon } from "lucide-react";

const Navbar = () => {
  return (
    <div className="flex items-center justify-between border-b border-gray-200 pb-4">
      {/* LEFT */}
      <div className="mx-auto sm:mx-0">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            height={36}
            width={36}
            alt="Trends"
            className="w-6 h-6 md:w-9 md:h-9"
          />
          <p className="text-md font-medium tracking-wider">TRENDS</p>
        </Link>
      </div>
      {/* RIGHT */}
      <div className="hidden sm:flex items-center justify-between gap-4">
        <Searchbar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-700" />
        </Link>
        <Heart className="w-4 h-4 text-gray-700" />
        <ShoppingCart className="w-4 h-4 text-gray-700" />
        <Link href="/login">Sign in</Link>
      </div>
    </div>
  );
};

export default Navbar;

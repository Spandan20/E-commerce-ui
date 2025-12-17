import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="mt-16 flex flex-col items-center gap-6 p-6 md:flex-row md:justify-between bg-gray-800">
      <div className="flex flex-col gap-6">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            height={36}
            width={36}
            alt="Trends"
            className="w-6 h-6 md:w-9 md:h-9"
          />
          <p className="text-md font-medium text-gray-300 tracking-wider">
            TRENDS
          </p>
        </Link>
        <p className="text-sm text-gray-300">© 2025 TRENDS</p>
        <p className="text-sm text-gray-300">All Rights Reserved</p>
      </div>

      <div className="flex flex-col gap-4 items-center md:items-start">
        <p className="font-medium text-gray-300">Links</p>
        <Link href="/" className="text-gray-400">
          Homepage
        </Link>
        <Link href="/" className="text-gray-400">
          Contact
        </Link>
        <Link href="/" className="text-gray-400">
          Terms of Service
        </Link>
        <Link href="/" className="text-gray-400">
          Privacy Policy
        </Link>
      </div>

      <div className="flex flex-col gap-4 items-center md:items-start">
        <p className="font-medium text-gray-300">Products</p>
        <Link href="/" className="text-gray-400">
          All Products
        </Link>
        <Link href="/" className="text-gray-400">
          New Arrivals
        </Link>
        <Link href="/" className="text-gray-400">
          Best Sellers
        </Link>
        <Link href="/" className="text-gray-400">
          Sale
        </Link>
      </div>

      <div className="flex flex-col gap-4 items-center md:items-start">
        <p className="font-medium text-gray-300">Company</p>
        <Link href="/" className="text-gray-400">
          About
        </Link>
        <Link href="/" className="text-gray-400">
          Blogs
        </Link>
        <Link href="/" className="text-gray-400">
          Affiliate Program
        </Link>
      </div>
    </div>
  );
};

export default Footer;

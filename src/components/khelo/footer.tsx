import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <p className="text-sm">&copy; {new Date().getFullYear()} Khelo24Match. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="#" className="text-sm hover:text-accent transition-colors">Terms & Conditions</Link>
            <Link href="#" className="text-sm hover:text-accent transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm hover:text-accent transition-colors">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

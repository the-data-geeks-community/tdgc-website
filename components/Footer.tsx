import Image from "next/image";
import Link from "next/link";

export default async function Footer() {
  return (
    <footer className="bg-navy px-6 py-12 md:px-12 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <div className="flex text-2xl font-semibold items-center gap-5 text-soft">
              <Image
                width={50}
                height={50}
                src="/assets/logo-white.png"
                alt="TDGC Logo"
              />
              <span>The Data Geeks Community</span>
            </div>
            <div className="flex flex-wrap tracking-wider gap-4 mt-4 font-mono">
              <p className="font-semibold text-[#AFC0DA] text-sm">
                {["COLLABORATE", "Learn", "Grow", "Excel"].join(" • ")}
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex flex-col gap-4">
                <Link href="/" className="text-soft hover:text-brand-orange transition-colors">Home</Link>
                <Link href="/about" className="text-soft hover:text-brand-orange transition-colors">About Us</Link>
                <Link href="/events" className="text-soft hover:text-brand-orange transition-colors">Events</Link>
                <Link href="/resources" className="text-soft hover:text-brand-orange transition-colors">Resources</Link>
            </div>
            <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-soft">Get in touch</h3>
                <span className="text-gray-400">geeks email</span>
                <span className="text-gray-400">whatsapp link</span>
                <span className="text-gray-400">socials</span>
            </div>
          </div>
        </div>
        <div className="-8 border-t py-5 border-slate-600 mt-10">
            <span className="text-slate-500">©2026 The Data Geeks Community</span>
        </div>
      </div>
    </footer>
  );
}

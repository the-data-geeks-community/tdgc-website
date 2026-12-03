import Image from "next/image";
import Link from "next/link";

export default async function Footer() {
  return (
    <section className="bg-navy px-6 py-20 md:px-12 md:py-10">
      <div className="mx-auto max-w-6xl">
        <div className=" flex justify-between">
          <div>
            <div className="flex text-2xl font-semibold items-center gap-5 text-soft">
              <Image
                width={50}
                height={50}
                src="/assets/logo white.png"
                alt="TDGC Logo"
              />
              <span>The Data Geeks Community</span>
            </div>
            <div className="flex flex-wrap tracking-wider gap-4 mt-4 font-mono">
              <span className="font-semibold text-[#AFC0DA] text-sm">
                COLLABORATE
              </span>
              <span className="font-semibold text-[#AFC0DA] text-sm">•</span>
              <span className="font-semibold text-[#AFC0DA] text-sm">
                LEARN
              </span>
              <span className="font-semibold text-[#AFC0DA] text-sm">•</span>
              <span className="font-semibold text-[#AFC0DA] text-sm">GROW</span>
              <span className="font-semibold text-[#AFC0DA] text-sm">•</span>
              <span className="font-semibold text-[#AFC0DA] text-sm">
                EXCEL
              </span>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex flex-col gap-4">
                <Link href="/home" className="text-soft">Home</Link>
                <Link href="/home" className="text-soft">About Us</Link>
                <Link href="/home" className="text-soft">Events</Link>
                <Link href="/home" className="text-soft">Resources</Link>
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
    </section>
  );
}

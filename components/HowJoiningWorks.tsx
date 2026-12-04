import Image from "next/image";
import Link from "next/link";

export default async function HJW() {
  const cards = [
    {
      nos: "STEP 1",
      title: "Fill the form",
      body: "Answer a few questions about yourself",
    },
    {
      nos: "STEP 2",
      title: "Join the waitlist",
      body: "You are added to the waitlist and our WhatsApp group.",
    },
    {
      nos: "STEP 3",
      title: "Attend onboarding",
      body: "We schedule your onboarding meeting by email and in the group.",
    },
  ];

  return (
    <section id="join" className="bg-brand-green px-6 py-12 md:px-12 md:py-14">
      <div className="mx-auto max-w-6xl">
        <span className="text-sm font-semibold text-soft font-mono tracking-widest">
          HOW JOINING WORKS
        </span>
        <h2 className="mt-4 mb-10 text-3xl font-bold text-soft md:text-4xl">
          Three steps to get in
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div key={card.nos} className={`rounded-2xl bg-[#1A7A60] p-6`}>
              <span className={`font-semibold text-amber-400/75`}>
                {card.nos}
              </span>
              <h3 className="text-xl mt-2 font-bold text-soft">{card.title}</h3>
              <p className="mt-5 text-soft">{card.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex">
          <Link
            href="/#join"
            className="bg-brand-orange text-navy px-8 py-3.5 rounded-lg font-semibold hover:bg-white transition-colors duration-200 hover:text-navy"
          >
            Join the Community
          </Link>
        </div>
      </div>
    </section>
  );
}

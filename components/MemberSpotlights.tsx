import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { getProjects, type Project } from "@/lib/projects";

function cardImage(url: string) {
  return url.replace("/upload/", "/upload/w_800,h_400,c_fill,f_auto,q_auto/");
}

export function ProjectCard({ p }: { p: Project }) {
  const hasImage = p.image.startsWith("https://res.cloudinary.com/");
  const href = p.link.startsWith("https://") ? p.link : null;
  const cardClass =
    "flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white";

  const content = (
    <>
      {hasImage ? (
        <Image
          src={cardImage(p.image)}
          alt={p.title}
          width={800}
          height={400}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-[#E8EEF6] font-mono text-sm text-[#3F4B5F]">
          NO PREVIEW
        </div>
      )}
      <div className="p-6">
        <h3 className="text-lg font-bold text-navy">{p.title}</h3>
        <p className="mt-1 text-sm text-[#3F4B5F]">
          {[p.member, p.tools].filter(Boolean).join(" · ")}
        </p>
      </div>
    </>
  );

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${cardClass} transition-shadow duration-200 hover:shadow-lg`}
    >
      {content}
    </a>
  ) : (
    <article className={cardClass}>{content}</article>
  );
}

export default async function MemberSpotlight() {
  await connection();
  const projects = await getProjects();

  return (
    <section id="spotlight" className="bg-white px-6 py-12 md:px-12 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-sm font-semibold tracking-widest text-brand-green">
              MEMBER SPOTLIGHT
            </span>
            <h2 className="mt-4 text-3xl font-bold text-navy md:text-4xl">
              Work from our members
            </h2>
          </div>
          <Link
            href="/projects"
            className="font-semibold text-navy hover:text-brand-green"
          >
            See more projects →
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="mt-10 text-[#3F4B5F]">
            Member projects will appear here soon.
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard key={`${p.title}-${p.member}`} p={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
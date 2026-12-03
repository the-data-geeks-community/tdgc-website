import Papa from "papaparse";

export type Project = {
  title: string;
  member: string;
  tools: string;
  image: string;
  link: string;
};

export async function getProjects(): Promise<Project[]> {
  const url = process.env.PROJECTS_CSV_URL;
  if (!url) return [];

  try {
    const res = await fetch(url);
    if (!res.ok) return [];

    const { data } = Papa.parse<Record<string, string>>(await res.text(), {
      header: true,
      skipEmptyLines: true,
    });

    return data
      .map((row) => ({
        title: (row.Title ?? "").trim(),
        member: (row.Member ?? "").trim(),
        tools: (row.Tools ?? "").trim(),
        image: (row.Image ?? "").trim(),
        link: (row.Link ?? "").trim(),
      }))
      .filter((p) => p.title);
  } catch {
    return [];
  }
}
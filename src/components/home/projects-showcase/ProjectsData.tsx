import { getPublishedProjects } from "@/src/lib/services/project-service";
import ProjectsBrowser from "./ProjectsBrowser";

/**
 * Async Server Component that owns the only database read on the home page.
 *
 * It is intentionally split out of `app/page.tsx`. Awaiting the query in the
 * page itself put every section below it — hero, tech marquee and all seven
 * home sections — behind the same blocking `await`, so one slow query held
 * back the whole document. Owning the fetch here lets the parent render the
 * rest of the page immediately and stream only the showcase grid in.
 *
 * `getPublishedProjects` swallows database errors and resolves to `[]`, so
 * this component never throws and needs no error boundary.
 */
export default async function ProjectsData() {
  const projects = await getPublishedProjects();

  return <ProjectsBrowser initialProjects={projects} />;
}

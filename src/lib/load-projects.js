import {
  detailsToProject,
  fallbackProject,
  fallbackProjects,
  projectDetails,
  sortProjects,
} from "@/data/projects";
import { fetchGithubRepos } from "@/lib/github";
export async function loadGithubProjects(username) {
  const repos = await fetchGithubRepos(username);
  const fromGithub = repos.map((repo) => {
    const year = new Date(repo.pushed_at || repo.created_at)
      .getFullYear()
      .toString();
    const details = projectDetails[repo.name];
    const homepage = repo.homepage?.trim();
    if (details) {
      const project = detailsToProject(repo.name, details, repo.html_url, year);
      if (homepage) {
        project.links.demo = homepage;
      }
      return project;
    }
    return fallbackProject(
      repo.name,
      repo.html_url,
      repo.language,
      repo.description,
      year,
    );
  });
  const seen = new Set(fromGithub.map((project) => project.id));
  const locals = fallbackProjects.filter(
    (project) => projectDetails[project.id]?.local && !seen.has(project.id),
  );
  return sortProjects([...locals, ...fromGithub]);
}
export { fallbackProjects };

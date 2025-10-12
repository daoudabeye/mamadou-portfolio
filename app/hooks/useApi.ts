type Profile = { name?: string; github?: string; linkedin?: string; email?: string };

export function useProfile() {
  // Minimal stub: can be replaced with real API call later
  const data = {
    data: {
      name: "Daouda Beye",
      github: "https://github.com/daoudabeye",
      linkedin: "https://www.linkedin.com/in/daouda-beye-4035a760/",
      email: "dev@ikawaari.com",
    } as Profile,
  };
  return { data };
}

export function useProjects() {
  // Stub with empty data to let component fallback to defaults
  const data = { data: [] as Array<any> };
  const loading = false;
  return { data, loading };
}

export function useBlogPosts(page = 1, pageSize = 6) {
  // Stub with empty data to let component fallback to defaults
  const data = { data: [] as Array<any>, page, pageSize };
  const loading = false;
  return { data, loading };
}

export function useSkills() {
  const data = { data: [] as Array<any> };
  const loading = false;
  return { data, loading };
}

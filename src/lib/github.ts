export interface Repository {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
  topics: string[];
}

// CAMBIAR ESTO: Reemplaza 'vercel' con tu nombre de usuario de GitHub
const GITHUB_USERNAME = 'Avilarc'; 

export async function getRepositories(): Promise<Repository[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`, {
      next: { revalidate: 3600 }, // Revalidar cada hora
    });

    if (!res.ok) {
      console.error('Failed to fetch repositories:', res.statusText);
      return [];
    }

    const repos = await res.json();
    return repos;
  } catch (error) {
    console.error('Error fetching repositories:', error);
    return [];
  }
}

export async function getFeaturedRepositories(): Promise<Repository[]> {
  try {
    // Busca repositorios del usuario con el topic 'featured'
    const res = await fetch(
      `https://api.github.com/search/repositories?q=user:${GITHUB_USERNAME}+topic:featured&sort=updated&per_page=3`, 
      {
        next: { revalidate: 0 },
        headers: {
          'Accept': 'application/vnd.github.v3+json'
        }
      }
    );

    if (!res.ok) {
      console.error('Failed to fetch featured repositories:', res.statusText);
      return [];
    }

    const data = await res.json();
    return data.items || [];
  } catch (error) {
    console.error('Error fetching featured repositories:', error);
    return [];
  }
}

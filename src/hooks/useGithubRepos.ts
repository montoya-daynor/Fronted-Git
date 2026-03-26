import { useState } from 'react';
import type { GithubRepo } from '../types/github';

export const useGithubRepos = () => {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchRepos = async (username: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`http://localhost:8080/api/github/users/${username}/repos`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Usuario de GitHub no encontrado');
        }
        throw new Error(`Error en el servidor: ${response.status}`);
      }
      
      const data = await response.json();
      setRepos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al obtener los repositorios');
      setRepos([]);
    } finally {
      setIsLoading(false);
    }
  };

  return { repos, isLoading, error, fetchRepos };
};

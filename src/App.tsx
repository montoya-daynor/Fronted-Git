import { Github } from './components/icons/Github';
import './App.css';
import { SearchBar } from './components/SearchBar/SearchBar';
import { RepoCard } from './components/RepoCard/RepoCard';
import { useGithubRepos } from './hooks/useGithubRepos';

function App() {
  const { repos, isLoading, error, fetchRepos } = useGithubRepos();

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-logo">
          <Github size={48} color="#ffffff" />
        </div>
        <h1 className="app-title">GitHub Explorer</h1>
        <p className="app-subtitle">
          Busca cualquier usuario de GitHub y descubre sus repositorios públicos al instante.
        </p>
      </header>

      <main>
        <SearchBar onSearch={fetchRepos} isLoading={isLoading} />

        {error && (
          <div className="empty-state error-state">
            <p>{error}</p>
          </div>
        )}

        {repos.length > 0 && !isLoading && !error && (
          <>
            <div className="results-header">
              <h2 className="results-title">Repositorios</h2>
              <span className="results-count">{repos.length} proyectos</span>
            </div>
            <div className="repo-grid">
              {repos.map((repo, index) => (
                <RepoCard key={repo.name} repo={repo} index={index} />
              ))}
            </div>
          </>
        )}

        {repos.length === 0 && !isLoading && !error && (
          <div className="empty-state">
            <Github size={48} className="empty-state-icon" />
            <p>Ingresa un nombre de usuario para ver sus repositorios</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

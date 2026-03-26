import { Star, GitFork, Clock, Code, ExternalLink } from 'lucide-react';
import type { GithubRepo } from '../../types/github';
import './RepoCard.css';

interface RepoCardProps {
  repo: GithubRepo;
  index: number;
}

export const RepoCard = ({ repo, index }: RepoCardProps) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(date);
    } catch {
      return dateString;
    }
  };

  const animationStyle = {
    animationDelay: `${index * 0.05}s`
  };

  return (
    <div className="repo-card" style={animationStyle}>
      <div className="repo-card-header">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="repo-title">
          <h3>{repo.name}</h3>
          <ExternalLink size={16} className="external-link-icon" />
        </a>
      </div>
      
      <div className="repo-description">
        <p>{repo.description || 'Sin descripción disponible.'}</p>
      </div>
      
      <div className="repo-meta">
        {repo.language && (
          <div className="meta-item language">
            <Code size={16} className="meta-icon" />
            <span>{repo.language}</span>
          </div>
        )}
        
        <div className="meta-item stars">
          <Star size={16} className="meta-icon" />
          <span>{repo.stargazers_count}</span>
        </div>
        
        <div className="meta-item forks">
          <GitFork size={16} className="meta-icon" />
          <span>{repo.forks_count}</span>
        </div>
      </div>
      
      <div className="repo-footer">
        <Clock size={14} className="meta-icon" />
        <span>Creado: {formatDate(repo.created_at)}</span>
      </div>
    </div>
  );
};

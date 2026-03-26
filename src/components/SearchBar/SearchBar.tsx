import { useState } from 'react';
import { Search } from 'lucide-react';
import { Github } from '../icons/Github';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
}

export const SearchBar = ({ onSearch, isLoading }: SearchBarProps) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <Github className="search-icon-left" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Introduce el nombre de usuario de GitHub..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            autoFocus
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={isLoading || !username.trim()}
          >
            {isLoading ? (
              <span className="loader-dot pulse"></span>
            ) : (
              <Search size={18} />
            )}
            <span className="search-button-text">Buscar</span>
          </button>
        </div>
      </form>
    </div>
  );
};

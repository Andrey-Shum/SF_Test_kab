import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="app-header">
      <h1 className="app-title">Awesome Kanban Board</h1>

      <div className="user-menu">
        <button
          className="user-menu__toggle"
          type="button"
          aria-label="Открыть меню пользователя"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="user-avatar" aria-hidden="true">
            <span className="user-avatar__head" />
            <span className="user-avatar__body" />
          </span>
          <span className={`user-menu__arrow ${isMenuOpen ? 'user-menu__arrow--up' : ''}`} />
        </button>

        {isMenuOpen && (
          <ul className="user-menu__list">
            <li><button type="button" className="user-menu__item">Profile</button></li>
            <li><button type="button" className="user-menu__item">Log Out</button></li>
          </ul>
        )}
      </div>
    </header>
  );
};

export default Header;

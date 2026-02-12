import React from 'react';
import Icon from './Icon';

const Sidebar = ({ brand, items, onLogout, onNavigate }) => {
  const brandText = typeof brand === 'string' ? brand : '';
  const brandLines = brandText.split('\n').filter(Boolean);
  const isMultiLine = brandLines.length > 1;
  const handleItemClick = (event, item) => {
    event.preventDefault();
    if (item.disabled || !item.route) return;
    if (onNavigate) onNavigate(item.route);
  };

  return (
    <div className="sidebar">
      <div className={`brand ${isMultiLine ? 'multi-line' : ''}`}>
        <h2>
          {brandLines.map((line, index) => (
            <span key={index} className="brand-line">{line}</span>
          ))}
        </h2>
      </div>
      <div className="menu">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`menu-item ${item.active ? 'active' : ''} ${item.disabled ? 'disabled' : ''}`}
            onClick={(event) => handleItemClick(event, item)}
            disabled={Boolean(item.disabled)}
            aria-disabled={item.disabled ? 'true' : 'false'}
          >
            <span className="menu-icon">
              {item.icon ? <Icon name={item.icon} /> : null}
            </span>
            {item.label}
          </button>
        ))}
      </div>
      {onLogout && (
        <div className="sidebar-footer">
          <button type="button" className="menu-item logout-btn" onClick={onLogout}>
            <span className="menu-icon">
              <Icon name="logout" />
            </span>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Sidebar;

import type { MenuItem } from '../constants/menu';

interface MenuCardProps {
  item: MenuItem;
  onAdd: (name: string, price: number) => void;
}

export const MenuCard = ({ item, onAdd }: MenuCardProps) => {
  const badgeClass = item.badge ? `badge-${item.badge}` : '';
  const badgeText = item.badge === 'hot' ? '🔥 Hot' : item.badge === 'new' ? '✦ New' : item.badge === 'popular' ? '⭐ Popular' : '';

  return (
    <div className="menu-card">
      <div className="card-img-placeholder">{item.emoji}</div>
      <div className="card-body">
        <div className="card-title">{item.name}</div>
        <div className="card-desc">{item.desc}</div>
        <div className="card-footer">
          <span className="card-price">₨{item.price.toLocaleString()}</span>
          {badgeText && <span className={`badge ${badgeClass}`}>{badgeText}</span>}
        </div>
      </div>
      <button className="add-button" onClick={() => onAdd(item.name, item.price)}>
        Add to Order
      </button>
    </div>
  );
};

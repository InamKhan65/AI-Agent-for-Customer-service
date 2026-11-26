interface CategoryNavProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export const CategoryNav = ({ categories, selected, onSelect }: CategoryNavProps) => {
  return (
    <div className="category-nav">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`cat-pill ${cat === selected ? 'active' : ''}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

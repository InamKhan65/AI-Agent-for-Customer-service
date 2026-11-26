interface CartItem {
  price: number;
  qty: number;
}

interface CartProps {
  items: Record<string, CartItem>;
  onRemove: (name: string) => void;
  onPlaceOrder: () => void;
}

export const Cart = ({ items, onRemove, onPlaceOrder }: CartProps) => {
  const total = Object.values(items).reduce((sum, item) => sum + item.price * item.qty, 0);
  const isEmpty = Object.keys(items).length === 0;

  return (
    <div className="sidebar-section">
      <div className="cart-title">🛒 Your Order</div>
      <div className="sidebar-divider"></div>

      {isEmpty ? (
        <p className="cart-empty">Your cart is empty.<br/>Add items from the menu.</p>
      ) : (
        <>
          {Object.entries(items).map(([name, item]) => {
            const line = item.price * item.qty;
            return (
              <div key={name} className="cart-item">
                <div className="cart-item-info">
                  <span className="cart-item-name">{name}</span>
                  <span className="cart-item-qty">×{item.qty}</span>
                </div>
                <span className="cart-item-price">₨{line.toLocaleString()}</span>
                <button
                  className="cart-item-remove"
                  onClick={() => onRemove(name)}
                  title="Remove item"
                >
                  ✕
                </button>
              </div>
            );
          })}

          <div className="cart-total">
            <span>Total</span>
            <span>₨{total.toLocaleString()}</span>
          </div>

          <div className="cart-actions">
            <button className="btn-primary" onClick={onPlaceOrder}>
              Place Order →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

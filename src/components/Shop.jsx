import { useAuth } from '../context/AuthContext';
import { useShop } from '../context/ShopContext';
import './Shop.css';

function formatTierReq(item) {
  const min = item.minRank ?? item.unlockRank;
  const max = item.maxRank ?? item.unlockRank;
  if (min === max) return `Unlock: Rank #${min}`;
  return `Unlock: Ranks #${min}-${max}`;
}

export default function Shop() {
  const { currentUser, allUsers } = useAuth();
  const {
    shopItems,
    getRankForUser,
    isUnlocked,
    getEquipped,
    equip,
    unequip,
  } = useShop();

  const userRank = getRankForUser(currentUser?.id, allUsers);
  const equippedId = getEquipped(currentUser?.id);

  if (!currentUser) return null;

  return (
    <aside className="shop">
      <h2 className="shop-title">🏪 Shop</h2>
      <p className="shop-subtitle">Your rank: <strong>#{userRank}</strong></p>
      <div className="shop-items">
        {shopItems.map((item) => {
          const unlocked = isUnlocked(item.id, userRank);
          const isEquipped = equippedId === item.id;
          return (
            <div
              key={item.id}
              className={`shop-item ${item.minRank === 1 ? 'shop-item-exclusive' : ''} ${!unlocked ? 'locked' : ''} ${isEquipped ? 'equipped' : ''}`}
            >
              {item.minRank === 1 && <span className="shop-item-exclusive-badge">#1</span>}
              <span className="shop-item-icon">{item.icon}</span>
              <div className="shop-item-info">
                <span className="shop-item-name">{item.name}</span>
                <span className="shop-item-desc">{item.description}</span>
                <span className="shop-item-req">
                  {unlocked ? '✓ Unlocked' : formatTierReq(item)}
                </span>
              </div>
              {unlocked && (
                <button
                  type="button"
                  className={`shop-item-btn ${isEquipped ? 'equipped' : ''}`}
                  onClick={() => (isEquipped ? unequip(currentUser.id) : equip(currentUser.id, item.id))}
                >
                  {isEquipped ? 'Equipped' : 'Equip'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}

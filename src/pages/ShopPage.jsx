import Shop from '../components/Shop';
import MonthlyGoals from '../components/MonthlyGoals';
import './ShopPage.css';

export default function ShopPage() {
  return (
    <div className="shop-page">
      <h1 className="page-title">Shop</h1>
      <p className="shop-page-subtitle">Exclusive profile customizations — unlock by climbing the leaderboard</p>
      <Shop />
      <MonthlyGoals />
    </div>
  );
}

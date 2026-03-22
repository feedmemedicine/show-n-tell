import ProfileCard from '../components/ProfileCard';
import { useAuth } from '../context/AuthContext';

export default function Profiles() {
  const { allUsers } = useAuth();
  return (
    <div className="profiles-page">
      <h1 className="page-title">Profiles</h1>
      <div className="profiles-grid">
        {allUsers.map((user) => (
          <ProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

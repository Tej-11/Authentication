import { useState, useEffect } from 'react';
import { getUsers, modifyUser } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { getAccessToken } from '../services/api';

function parseJwt(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modifying, setModifying] = useState(null);
  const [feedback, setFeedback] = useState('');
  const { isLoggedIn } = useAuth();

  const token = getAccessToken();
  const currentUser = token ? parseJwt(token) : null;
  const isAdmin = currentUser?.role === 'admin';

  async function fetchUsers() {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  async function handleRoleToggle(user) {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    setModifying(user.id);
    setFeedback('');
    try {
      await modifyUser(user.id, newRole);
      setFeedback(`Updated ${user.username} to ${newRole}`);
      await fetchUsers();
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setModifying(null);
    }
  }

  if (loading) {
    return (
      <div className="page-container">
        <div className="spinner-wrap">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Users</h1>
        <span className="badge">{users.length} total</span>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {feedback && <div className="alert alert-success">{feedback}</div>}

      {!isLoggedIn && (
        <div className="alert alert-info">
          Log in as an admin to manage user roles.
        </div>
      )}

      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Role</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="text-muted">{user.id}</td>
                <td>
                  <strong>{user.username}</strong>
                  {currentUser?.sub === user.id && (
                    <span className="you-badge">you</span>
                  )}
                </td>
                <td>
                  <span className={`role-badge role-${user.role}`}>
                    {user.role}
                  </span>
                </td>
                {isAdmin && (
                  <td>
                    <button
                      className={`btn btn-sm ${user.role === 'admin' ? 'btn-outline' : 'btn-primary'}`}
                      onClick={() => handleRoleToggle(user)}
                      disabled={modifying === user.id || currentUser?.sub === user.id}
                    >
                      {modifying === user.id
                        ? 'Updating...'
                        : user.role === 'admin'
                        ? 'Demote'
                        : 'Promote'}
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import UserForm from '../components/UserForm';
import UserList from '../components/UserList';
import userService from '../services/userService';
import { User } from '../types/user';

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [editingUser, setEditingUser] = useState<User | undefined>();
  const [successMessage, setSuccessMessage] = useState<string>('');

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch users';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleFormSubmit = async (userData: Omit<User, 'id'>) => {
    setFormError('');
    setSuccessMessage('');

    try {
      if (editingUser?.id) {
        // Update existing user
        await userService.updateUser(editingUser.id, userData);
        setSuccessMessage('User updated successfully');
      } else {
        // Create new user
        await userService.createUser(userData);
        setSuccessMessage('User created successfully');
      }

      // Refresh user list
      await fetchUsers();
      setEditingUser(undefined);

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save user';
      setFormError(message);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setFormError('');
    setSuccessMessage('');
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string | number) => {
    try {
      await userService.deleteUser(id);
      setSuccessMessage('User deleted successfully');
      await fetchUsers();

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete user';
      setError(message);
    }
  };

  const handleCancelEdit = () => {
    setEditingUser(undefined);
    setFormError('');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>User Management System</h1>
      </header>

      <main className="app-main">
        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}

        <UserForm
          onSubmit={handleFormSubmit}
          initialData={editingUser}
          loading={loading}
          error={formError}
        />

        {editingUser && (
          <div style={{ marginBottom: '16px' }}>
            <button
              className="btn-secondary"
              onClick={handleCancelEdit}
              style={{ marginRight: '8px' }}
            >
              Clear Edit
            </button>
          </div>
        )}

        <UserList
          users={users}
          loading={loading}
          error={error}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
};

export default UsersPage;

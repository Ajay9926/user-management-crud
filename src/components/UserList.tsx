import React from 'react';
import { User } from '../types/user';
import ConfirmDialog from './ConfirmDialog';

interface UserListProps {
  users: User[];
  loading: boolean;
  error?: string;
  onEdit: (user: User) => void;
  onDelete: (id: string | number) => Promise<void>;
}

const UserList: React.FC<UserListProps> = ({
  users,
  loading,
  error,
  onEdit,
  onDelete,
}) => {
  const [deleteConfirm, setDeleteConfirm] = React.useState<{
    open: boolean;
    userId: string | number | null;
    userName: string;
  }>({
    open: false,
    userId: null,
    userName: '',
  });

  const [deleting, setDeleting] = React.useState(false);

  const handleDeleteClick = (user: User) => {
    setDeleteConfirm({
      open: true,
      userId: user.id || null,
      userName: `${user.firstName} ${user.lastName}`,
    });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteConfirm.userId) return;

    setDeleting(true);
    try {
      await onDelete(deleteConfirm.userId);
      setDeleteConfirm({ open: false, userId: null, userName: '' });
    } catch (err) {
      // Error is handled by parent component
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="alert alert-error">Error: {error}</div>;
  }

  if (users.length === 0) {
    return (
      <div className="table-container">
        <h2 className="table-title">Users</h2>
        <div className="empty-state">
          <h3>No users found</h3>
          <p>Add a new user to get started</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="table-container">
        <h2 className="table-title">Users</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.phoneNumber}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-edit"
                        onClick={() => onEdit(user)}
                        title="Edit user"
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteClick(user)}
                        title="Delete user"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={deleteConfirm.open}
        title="Confirm Delete"
        message={`Are you sure you want to delete ${deleteConfirm.userName}?`}
        onConfirm={handleDeleteConfirm}
        onCancel={() =>
          setDeleteConfirm({ open: false, userId: null, userName: '' })
        }
        loading={deleting}
      />
    </>
  );
};

export default UserList;

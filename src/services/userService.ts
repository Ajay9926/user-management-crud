import { User } from '../types/user';

// Initialize users from localStorage or use default data
const initializeUsers = (): User[] => {
  const stored = localStorage.getItem('users');
  if (stored) {
    return JSON.parse(stored);
  }
  return [
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@example.com', phoneNumber: '+1234567890' },
    { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', phoneNumber: '+1987654321' },
    { id: 3, firstName: 'Bob', lastName: 'Johnson', email: 'bob@example.com', phoneNumber: '+1555555555' },
  ];
};

let users = initializeUsers();

const saveUsers = () => {
  localStorage.setItem('users', JSON.stringify(users));
};

const userService = {
  async getAllUsers(): Promise<User[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...users]), 300);
    });
  },

  async getUserById(id: string | number): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = users.find((u) => u.id === Number(id));
        if (user) {
          resolve({ ...user });
        } else {
          reject(new Error('User not found'));
        }
      }, 300);
    });
  },

  async createUser(user: Omit<User, 'id'>): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const ids = users.map((u) => (typeof u.id === 'number' ? u.id : 0));
        const newUser: User = {
          ...user,
          id: Math.max(...ids, 0) + 1,
        };
        users.push(newUser);
        saveUsers();
        resolve({ ...newUser });
      }, 300);
    });
  },

  async updateUser(id: string | number, updates: Partial<User>): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = users.findIndex((u) => u.id === Number(id));
        if (index >= 0) {
          users[index] = { ...users[index], ...updates };
          saveUsers();
          resolve({ ...users[index] });
        } else {
          reject(new Error('User not found'));
        }
      }, 300);
    });
  },

  async deleteUser(id: string | number): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = users.findIndex((u) => u.id === Number(id));
        if (index >= 0) {
          users.splice(index, 1);
          saveUsers();
          resolve();
        } else {
          reject(new Error('User not found'));
        }
      }, 300);
    });
  },
};

export default userService;

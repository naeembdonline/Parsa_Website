import React, { useEffect, useState } from 'react';
import { getUsers, saveUser } from '../services/dataService';
import type { SystemUser } from '../types';
import { COLORS } from '../constants';

export const UsersView: React.FC = () => {
  const [users, setUsers] = useState<SystemUser[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    username: '',
    password: '',
    role: 'Manager' as const,
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = getUsers();
    setUsers(allUsers);
  };

  const toggleActive = (id: string) => {
    const user = users.find(u => u.id === id);
    if (user && user.username !== 'admin') {
      saveUser({ ...user, active: !user.active });
      loadUsers();
    }
  };

  const handleAddUser = () => {
    if (!newUser.name || !newUser.username || !newUser.password) {
      alert('অনুগ্রহ করে সব তথ্য পূরণ করুন');
      return;
    }

    const user: SystemUser = {
      id: Date.now().toString(),
      name: newUser.name,
      username: newUser.username,
      password: newUser.password,
      role: newUser.role,
      active: true,
    };

    saveUser(user);
    loadUsers();
    setNewUser({ name: '', username: '', password: '', role: 'Manager' });
    setShowAddModal(false);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'SuperAdmin': return 'bg-danger/20 text-danger';
      case 'Admin': return 'bg-gold/20 text-gold';
      case 'Manager': return 'bg-success/20 text-success';
      case 'Operation': return 'bg-gray/20 text-gray';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-gray">মোট {users.length}জন ইউজার</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
          style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
        >
          নতুন ইউজার যোগ করুন
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-surface rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-background">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase">নাম</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase">ইউজারনেম</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase">ভূমিকা</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray uppercase">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-white/5">
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium">{user.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-mono text-gray">{user.username}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getRoleColor(user.role)}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => toggleActive(user.id)}
                      disabled={user.username === 'admin'}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        user.active ? 'bg-success' : 'bg-gray'
                      } ${user.username === 'admin' ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          user.active ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-surface rounded-xl p-6 border border-border max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">নতুন ইউজার যোগ করুন</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">নাম</label>
                <input
                  type="text"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">ইউজারনেম</label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">পাসওয়ার্ড</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">ভূমিকা</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value as any })}
                  className="w-full px-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:border-gold"
                >
                  <option value="Manager">Manager</option>
                  <option value="Operation">Operation</option>
                  <option value="Admin">Admin</option>
                  <option value="SuperAdmin">SuperAdmin</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAddUser}
                className="flex-1 px-4 py-2 rounded-lg font-medium transition-all hover:scale-105"
                style={{ backgroundColor: COLORS.gold, color: COLORS.background }}
              >
                যোগ করুন
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 rounded-lg font-medium border border-gold text-gold hover:bg-gold/10"
              >
                বাতিল
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

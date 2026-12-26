import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const RoleManagement = () => {
  const { axios, user, isAdmin } = useAppContext();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState('');

  const roleCapabilities = {
    user: {
      title: 'Guest/User',
      icon: '👤',
      color: 'blue',
      permissions: [
        '✅ Book rooms',
        '✅ View own bookings',
        '✅ Search hotels',
        '✅ Write reviews',
        '❌ Cannot manage hotels',
        '❌ Cannot access admin panel'
      ]
    },
    hotelOwner: {
      title: 'Hotel Owner',
      icon: '🏨',
      color: 'green',
      permissions: [
        '✅ All user permissions',
        '✅ Create/manage hotels',
        '✅ Create/manage rooms',
        '✅ View hotel bookings',
        '✅ Manage hotel settings',
        '❌ Cannot access admin panel',
        '❌ Cannot manage other hotels'
      ]
    },
    admin: {
      title: 'Administrator',
      icon: '👑',
      color: 'purple',
      permissions: [
        '✅ All permissions',
        '✅ Manage all users',
        '✅ Manage all hotels',
        '✅ View all bookings',
        '✅ Access admin dashboard',
        '✅ Change user roles',
        '✅ System configuration'
      ]
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchUsers();
    }
  }, [isAdmin]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/user/all');
      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      toast.error('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async () => {
    if (!selectedUser || !newRole) {
      toast.error('Please select user and new role');
      return;
    }

    try {
      const { data } = await axios.put('/api/user/role', {
        userId: selectedUser._id,
        newRole
      });

      if (data.success) {
        toast.success(data.message);
        fetchUsers(); // Refresh users list
        setSelectedUser(null);
        setNewRole('');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change role');
    }
  };

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Access Denied</h2>
          <p className="text-gray-600">Only administrators can access role management</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">🎭 Role Management</h1>
          <p className="mt-2 text-gray-600">Manage user roles and permissions</p>
        </div>

        {/* Role Capabilities Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {Object.entries(roleCapabilities).map(([role, info]) => (
            <div key={role} className={`bg-white rounded-lg shadow-md p-6 border-l-4 border-${info.color}-500`}>
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">{info.icon}</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{info.title}</h3>
                  <p className="text-sm text-gray-500 capitalize">{role}</p>
                </div>
              </div>
              <div className="space-y-1">
                {info.permissions.map((permission, index) => (
                  <div key={index} className="text-sm text-gray-600">{permission}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* User Management */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">👥 User Management</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading users...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Role Change Form */}
              <div className="border-b pb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Change User Role</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
                    <select
                      value={selectedUser?._id || ''}
                      onChange={(e) => {
                        const user = users.find(u => u._id === e.target.value);
                        setSelectedUser(user);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Choose a user...</option>
                      {users.map(user => (
                        <option key={user._id} value={user._id}>
                          {user.email} ({user.role})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Role</label>
                    <select
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select role...</option>
                      <option value="user">User</option>
                      <option value="hotelOwner">Hotel Owner</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  
                  <div className="flex items-end">
                    <button
                      onClick={handleRoleChange}
                      disabled={!selectedUser || !newRole}
                      className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                      Change Role
                    </button>
                  </div>
                </div>
              </div>

              {/* Users List */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">All Users ({users.length})</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10">
                                <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                  <span className="text-sm font-medium text-gray-700">
                                    {user.email.charAt(0).toUpperCase()}
                                  </span>
                                </div>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{user.email}</div>
                                <div className="text-sm text-gray-500">ID: {user._id.slice(-8)}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              user.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                              user.role === 'hotelOwner' ? 'bg-green-100 text-green-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {roleCapabilities[user.role]?.icon} {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                              Active
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoleManagement;

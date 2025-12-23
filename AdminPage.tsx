import React, { useState } from 'react';
import { useApp, User } from '../context/AppContext';
import { Button } from '../components/Button';
import { Shield, Check, X, Trophy, Hash, Users, MessageCircle, Trash2, Edit2, Save, LogOut, Search, Activity, DollarSign, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { editUserSchema, EditUserFormValues } from '../lib/schemas';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { formatCurrency } from '../lib/utils';

export const AdminPage = () => {
  const { isAdmin, setIsAdmin, adminLogout, pendingUsers, approveUser, rejectUser, t, drawWinners, winners, toggleWinner, subscribers, updateUser, deleteUser, messages, deleteMessage, stats } = useApp();
  const [creds, setCreds] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState<'pending' | 'users' | 'chat'>('pending');
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (creds.username === 'unzipUZ' && creds.password === 'anonmos1111@@@@####') {
      setIsAdmin(true);
      toast.success('مرحباً بك أيها المسؤول');
    } else {
      toast.error('بيانات الدخول غير صحيحة');
    }
  };

  const filteredSubscribers = subscribers.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.phone.includes(searchTerm) ||
    u.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAdmin) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center p-4 bg-gray-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gray-800 to-gray-600"></div>
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                <Shield className="w-10 h-10 text-gray-800" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{t.adminLogin}</h1>
            <p className="text-gray-500 text-sm mt-2">Restricted Access Area</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                type="text"
                placeholder={t.username}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 outline-none transition-all"
                value={creds.username}
                onChange={e => setCreds({...creds, username: e.target.value})}
                />
            </div>
            <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                type="password"
                placeholder={t.password}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-200 focus:border-gray-400 outline-none transition-all"
                value={creds.password}
                onChange={e => setCreds({...creds, password: e.target.value})}
                />
            </div>
            <Button type="submit" className="w-full mt-4">{t.login}</Button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 py-8">
      {/* Header & Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                <Shield className="text-gray-800" />
                {t.adminDashboard}
            </h1>
            <p className="text-gray-500 text-sm mt-1">Overview of system performance</p>
        </div>
        <div className="flex gap-2">
            <div className="flex items-center gap-2 bg-yellow-50 px-3 py-2 rounded-lg border border-yellow-100 mr-2">
                <Trophy size={16} className="text-yellow-600" />
                <span className="text-sm font-bold text-yellow-700">{winners.length} / 50 Winners</span>
            </div>
            <Button onClick={drawWinners} variant="gold" disabled={winners.length > 0} className="text-sm px-4 shadow-lg shadow-yellow-500/20">
                <Trophy className="mr-2" size={16} />
                {winners.length > 0 ? "Re-Draw Winners" : "Draw 50 Winners"}
            </Button>
            <Button onClick={adminLogout} variant="secondary" className="text-sm px-4 hover:bg-red-50 hover:text-red-500 hover:border-red-200">
                <LogOut className="mr-2" size={16} />
                Logout
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                  <DollarSign size={24} />
              </div>
              <div>
                  <p className="text-sm text-gray-500 font-medium">Total Raised</p>
                  <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.totalRaised)}</p>
              </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                  <Users size={24} />
              </div>
              <div>
                  <p className="text-sm text-gray-500 font-medium">Total Subscribers</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.subscribersCount}</p>
              </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
                  <Activity size={24} />
              </div>
              <div>
                  <p className="text-sm text-gray-500 font-medium">Pending Requests</p>
                  <p className="text-2xl font-bold text-gray-900">{pendingUsers.length}</p>
              </div>
          </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden min-h-[500px]">
        {/* Tabs */}
        <div className="flex border-b border-gray-100 overflow-x-auto">
            <button 
                onClick={() => setActiveTab('pending')}
                className={`flex-1 py-4 px-6 font-bold text-sm flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === 'pending' ? 'border-gray-800 text-gray-900 bg-gray-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
                <Shield size={18} />
                {t.pendingPayments}
                {pendingUsers.length > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{pendingUsers.length}</span>}
            </button>
            <button 
                onClick={() => setActiveTab('users')}
                className={`flex-1 py-4 px-6 font-bold text-sm flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === 'users' ? 'border-gray-800 text-gray-900 bg-gray-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
                <Users size={18} />
                {t.manageUsers}
            </button>
            <button 
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-4 px-6 font-bold text-sm flex items-center justify-center gap-2 transition-all border-b-2 ${activeTab === 'chat' ? 'border-gray-800 text-gray-900 bg-gray-50' : 'border-transparent text-gray-500 hover:bg-gray-50'}`}
            >
                <MessageCircle size={18} />
                {t.manageChat}
            </button>
        </div>

        <div className="p-6">
            {activeTab === 'pending' && (
                <div className="space-y-4">
                {pendingUsers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                        <Check className="w-16 h-16 mb-4 text-green-100" />
                        <p>No pending payments to review.</p>
                    </div>
                ) : (
                    pendingUsers.map(user => (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={user.id} 
                        className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100 gap-4 hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold text-xl">
                                {user.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-gray-900">{user.name}</h3>
                                <div className="flex flex-wrap gap-2 text-sm text-gray-500 mt-1">
                                    <span className="flex items-center gap-1"><Users size={14} /> {user.country}</span>
                                    <span className="flex items-center gap-1"><Hash size={14} /> {user.phone}</span>
                                </div>
                                <div className="mt-3 flex items-center gap-3">
                                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-1">
                                        <DollarSign size={14} /> {user.amountPaid}
                                    </span>
                                    {user.txId && (
                                        <span className="bg-white border border-gray-200 text-gray-500 px-3 py-1 rounded-lg text-xs font-mono flex items-center gap-1">
                                            <Hash size={12} /> {user.txId}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3 mt-4 md:mt-0">
                        <button onClick={() => approveUser(user.id)} className="flex-1 md:flex-none px-6 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 font-bold shadow-lg shadow-gray-900/10">
                            <Check size={18} /> {t.approve}
                        </button>
                        <button onClick={() => rejectUser(user.id)} className="flex-1 md:flex-none px-6 py-2 bg-white border border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2 font-bold">
                            <X size={18} /> {t.reject}
                        </button>
                        </div>
                    </motion.div>
                    ))
                )}
                </div>
            )}

            {activeTab === 'users' && (
                <div>
                    <div className="mb-6 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input 
                            type="text" 
                            placeholder="Search users by name, phone or country..." 
                            className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-200"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="overflow-x-auto rounded-xl border border-gray-100">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50">
                                <tr className="text-gray-500 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-medium">User</th>
                                    <th className="p-4 font-medium">Contact</th>
                                    <th className="p-4 font-medium">Contribution</th>
                                    <th className="p-4 font-medium">Status</th>
                                    <th className="p-4 font-medium">Winner?</th>
                                    <th className="p-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredSubscribers.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="p-8 text-center text-gray-400">No users found matching your search.</td>
                                    </tr>
                                ) : (
                                    filteredSubscribers.map(user => (
                                        <UserRow 
                                            key={user.id} 
                                            user={user} 
                                            isWinner={winners.some(w => w.id === user.id)}
                                            isEditing={editingUser === user.id} 
                                            onEdit={() => setEditingUser(user.id)}
                                            onCancel={() => setEditingUser(null)}
                                            onSave={(data) => {
                                                updateUser(user.id, data);
                                                setEditingUser(null);
                                            }}
                                            onDelete={() => {
                                                if(window.confirm(t.deleteConfirm)) deleteUser(user.id);
                                            }}
                                            onToggleWinner={() => toggleWinner(user.id)}
                                        />
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'chat' && (
                <div className="space-y-2">
                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                            <MessageCircle className="w-16 h-16 mb-4 text-gray-100" />
                            <p>Chat history is clean.</p>
                        </div>
                    ) : (
                        messages.map(msg => (
                            <div key={msg.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-xs font-bold border border-gray-200">
                                        {msg.user.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-sm text-gray-900">{msg.user}</span>
                                            <span className="text-[10px] text-gray-400">{new Date(msg.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                        <p className="text-gray-600 text-sm mt-1">{msg.text}</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => deleteMessage(msg.id)} 
                                    className="text-gray-400 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                                    title="Delete Message"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

// Helper component for editable row
const UserRow = ({ user, isWinner, isEditing, onEdit, onCancel, onSave, onDelete, onToggleWinner }: { 
    user: User, 
    isWinner: boolean,
    isEditing: boolean, 
    onEdit: () => void, 
    onCancel: () => void, 
    onSave: (data: EditUserFormValues) => void,
    onDelete: () => void,
    onToggleWinner: () => void
}) => {
    const { register, handleSubmit, formState: { errors } } = useForm<EditUserFormValues>({
        resolver: zodResolver(editUserSchema),
        defaultValues: {
            name: user.name,
            phone: user.phone,
            country: user.country,
            amountPaid: user.amountPaid
        }
    });

    if (isEditing) {
        return (
            <tr className="bg-yellow-50/50">
                <td className="p-4">
                    <input {...register('name')} className="w-full p-2 border border-yellow-200 rounded-lg text-sm focus:outline-none focus:border-yellow-400" placeholder="Name" />
                    {errors.name && <span className="text-red-500 text-xs block mt-1">{errors.name.message}</span>}
                </td>
                <td className="p-4">
                    <div className="space-y-2">
                        <input {...register('country')} className="w-full p-2 border border-yellow-200 rounded-lg text-sm focus:outline-none focus:border-yellow-400" placeholder="Country" />
                        <input {...register('phone')} className="w-full p-2 border border-yellow-200 rounded-lg text-sm focus:outline-none focus:border-yellow-400" placeholder="Phone" />
                    </div>
                </td>
                <td className="p-4">
                    <input {...register('amountPaid', { valueAsNumber: true })} type="number" className="w-24 p-2 border border-yellow-200 rounded-lg text-sm focus:outline-none focus:border-yellow-400" />
                </td>
                <td className="p-4 text-sm text-gray-500">{user.status}</td>
                <td className="p-4"></td>
                <td className="p-4 text-right">
                    <div className="flex justify-end gap-2">
                        <button onClick={handleSubmit(onSave)} className="p-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"><Save size={16} /></button>
                        <button onClick={onCancel} className="p-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-colors"><X size={16} /></button>
                    </div>
                </td>
            </tr>
        );
    }

    return (
        <tr className="hover:bg-gray-50 transition-colors group">
            <td className="p-4">
                <div className="font-bold text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-400 font-mono mt-1">ID: {user.id.slice(0, 6)}</div>
            </td>
            <td className="p-4">
                <div className="text-sm text-gray-900">{user.country}</div>
                <div className="text-sm text-gray-500">{user.phone}</div>
            </td>
            <td className="p-4">
                <span className="font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md text-sm">${user.amountPaid}</span>
            </td>
            <td className="p-4">
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {user.status}
                </span>
            </td>
            <td className="p-4">
                <button 
                    onClick={onToggleWinner}
                    className={`p-2 rounded-full transition-all ${isWinner ? 'bg-yellow-100 text-yellow-600 shadow-sm' : 'bg-gray-100 text-gray-400 hover:bg-yellow-50 hover:text-yellow-400'}`}
                    title="Toggle Winner Status"
                >
                    <Trophy size={18} className={isWinner ? "fill-yellow-600" : ""} />
                </button>
            </td>
            <td className="p-4 text-right">
                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={onEdit} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"><Edit2 size={16} /></button>
                    <button onClick={onDelete} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                </div>
            </td>
        </tr>
    );
};

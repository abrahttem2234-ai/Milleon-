import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, translations } from '../data/translations';
import { generateRandomWinner } from '../lib/utils';
import toast from 'react-hot-toast';

export interface User {
  id: string;
  name: string;
  phone: string;
  country: string;
  status: 'pending_payment' | 'pending_approval' | 'active';
  amountPaid?: number;
  txId?: string;
  joinedAt: number;
}

export interface Message {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
  user: User | null;
  login: (data: Omit<User, 'id' | 'status' | 'joinedAt'>) => void;
  logout: () => void;
  submitPayment: (amount: number, txId: string, verified?: boolean) => void;
  stats: {
    totalRaised: number;
    subscribersCount: number;
    goal: number;
  };
  subscribers: User[];
  messages: Message[];
  sendMessage: (text: string) => void;
  deleteMessage: (id: string) => void;
  pendingUsers: User[];
  approveUser: (id: string) => void;
  rejectUser: (id: string) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  winners: User[];
  drawWinners: () => void;
  toggleWinner: (id: string) => void;
  isAdmin: boolean;
  setIsAdmin: (val: boolean) => void;
  adminLogout: () => void;
  refreshUserData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const GOAL = 1000000;

// Helper to clean phone numbers for consistent matching
const normalizePhone = (phone: string) => {
  return phone.replace(/[\s\-\(\)\+]/g, ''); // Removes spaces, dashes, brackets, plus signs
};

// 1. Initial Dummy Data (Simulating a Database)
const INITIAL_DB_USERS: User[] = [
  // Active Subscribers
  { id: '1', name: 'Sarah Connor', phone: '123456789', country: 'United States', status: 'active', amountPaid: 20, joinedAt: Date.now() - 100000 },
  { id: '2', name: 'Omar Ali', phone: '9665555555', country: 'Saudi Arabia', status: 'active', amountPaid: 15, joinedAt: Date.now() - 200000 },
  { id: '3', name: 'John Doe', phone: '447700900', country: 'United Kingdom', status: 'active', amountPaid: 10, joinedAt: Date.now() - 300000 },
  { id: '4', name: 'Fatima Hassan', phone: '9715000000', country: 'United Arab Emirates', status: 'active', amountPaid: 20, joinedAt: Date.now() - 400000 },
  
  // Pending Requests (For Admin to test approval)
  { id: '5', name: 'Pending User 1', phone: '2010000001', country: 'Egypt', status: 'pending_approval', amountPaid: 10, txId: '0x123...abc', joinedAt: Date.now() - 5000 },
  { id: '6', name: 'Pending User 2', phone: '9650000002', country: 'Kuwait', status: 'pending_approval', amountPaid: 15, txId: '0x456...def', joinedAt: Date.now() - 6000 },
];

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ar');
  const t = translations[language];
  
  // 2. "Database" State - Holds ALL users
  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('allUsers');
    return saved ? JSON.parse(saved) : INITIAL_DB_USERS;
  });

  // Current Session User (Logged in user)
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAdmin, setIsAdminState] = useState<boolean>(() => {
    return localStorage.getItem('isAdmin') === 'true';
  });

  const [messages, setMessages] = useState<Message[]>([]);
  
  // Winners State
  const [winners, setWinners] = useState<User[]>(() => {
    const saved = localStorage.getItem('winners');
    return saved ? JSON.parse(saved) : [];
  });

  // 3. Derived Lists
  const subscribers = allUsers.filter(u => u.status === 'active');
  const pendingUsers = allUsers.filter(u => u.status === 'pending_approval');

  // Stats
  const totalRaised = subscribers.reduce((acc, curr) => acc + (curr.amountPaid || 0), 0);
  const subscribersCount = subscribers.length;

  // --- SYNC LOGIC START ---
  // This effect ensures that if the Admin approves a user in one tab, 
  // the User's tab updates automatically.
  useEffect(() => {
    const syncData = () => {
      const savedUsers = localStorage.getItem('allUsers');
      if (savedUsers) {
        const parsedUsers = JSON.parse(savedUsers);
        // Only update if data actually changed to avoid loops
        setAllUsers(prev => {
            if (JSON.stringify(prev) !== savedUsers) return parsedUsers;
            return prev;
        });
      }
      
      const savedWinners = localStorage.getItem('winners');
      if (savedWinners) {
        const parsedWinners = JSON.parse(savedWinners);
        setWinners(prev => {
             if (JSON.stringify(prev) !== savedWinners) return parsedWinners;
             return prev;
        });
      }
    };

    // Listen for storage events (changes in other tabs)
    window.addEventListener('storage', syncData);
    
    // Poll for changes (every 1s) to ensure fast UI updates
    const interval = setInterval(syncData, 1000);

    return () => {
      window.removeEventListener('storage', syncData);
      clearInterval(interval);
    };
  }, []);
  // --- SYNC LOGIC END ---

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('allUsers', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('winners', JSON.stringify(winners));
  }, [winners]);

  // Keep 'user' session in sync with 'allUsers' DB
  useEffect(() => {
    if (user) {
        // Find the most up-to-date version of this user from the DB
        const dbUser = allUsers.find(u => u.id === user.id);
        
        if (dbUser) {
            // If status changed (e.g. approved), update local session immediately
            if (JSON.stringify(dbUser) !== JSON.stringify(user)) {
                setUser(dbUser);
                localStorage.setItem('user', JSON.stringify(dbUser));
                
                // Optional: Notify user if they just got approved
                if (user.status !== 'active' && dbUser.status === 'active') {
                    toast.success(t.welcomeBackActive, { icon: '🎉' });
                }
            }
        } else {
            // User was deleted from DB
            logout();
        }
    } else {
        localStorage.removeItem('user');
    }
  }, [allUsers, user, t]);

  const setIsAdmin = (val: boolean) => {
      setIsAdminState(val);
      localStorage.setItem('isAdmin', String(val));
  };

  const adminLogout = () => {
      setIsAdmin(false);
      localStorage.removeItem('isAdmin');
      toast.success(t.logout);
  };

  // Actions
  const login = (data: Omit<User, 'id' | 'status' | 'joinedAt'>) => {
    const cleanInputPhone = normalizePhone(data.phone);
    
    // Check if user already exists based on NORMALIZED phone number
    const existingUser = allUsers.find(u => normalizePhone(u.phone) === cleanInputPhone);

    if (existingUser) {
        // Restore existing user session AND update details if they changed
        const updatedUser = { 
          ...existingUser, 
          name: data.name, 
          country: data.country,
          phone: cleanInputPhone // Update to clean format
        };

        // Update in "DB"
        setAllUsers(prev => prev.map(u => u.id === existingUser.id ? updatedUser : u));
        
        // Set session
        setUser(updatedUser);
        
        if (updatedUser.status === 'active') {
            toast.success(t.welcomeBackActive, { icon: '🎉' });
        } else if (updatedUser.status === 'pending_approval') {
            toast(t.welcomeBackPending, { icon: '⏳' });
        } else {
            toast.success(`${t.welcomeBack} ${updatedUser.name}`, { icon: '👋' });
        }
    } else {
        // Create new user
        const newUser: User = {
          ...data,
          phone: cleanInputPhone, // Save clean format
          id: Math.random().toString(36).substr(2, 9),
          status: 'pending_payment',
          joinedAt: Date.now(),
        };
        
        // Add to "DB"
        setAllUsers(prev => [...prev, newUser]);
        // Set session
        setUser(newUser);
        
        toast.success(t.loginBtn);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast(t.logout, { icon: '👋' });
  };

  const refreshUserData = () => {
      if (!user) return;
      const savedUsers = localStorage.getItem('allUsers');
      if (savedUsers) {
          const parsedUsers: User[] = JSON.parse(savedUsers);
          const me = parsedUsers.find(u => u.id === user.id);
          if (me) setUser(me);
      }
  };

  const submitPayment = (amount: number, txId: string, verified: boolean = false) => {
    if (!user) return;
    
    const newStatus = verified ? 'active' : 'pending_approval';
    
    const updatedUser: User = { 
        ...user, 
        status: newStatus, 
        amountPaid: amount,
        txId: txId
    };
    
    // Update in "DB"
    setAllUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
    setUser(updatedUser);
    
    if (verified) {
        toast.success(t.verifySuccess);
    } else {
        toast.success(t.manualCheck);
    }
  };

  // Admin Actions
  const approveUser = (id: string) => {
    setAllUsers(prev => prev.map(u => u.id === id ? { ...u, status: 'active' } : u));
    toast.success(t.approve);
  };

  const rejectUser = (id: string) => {
    setAllUsers(prev => prev.map(u => 
        u.id === id ? { ...u, status: 'pending_payment', amountPaid: undefined, txId: undefined } : u
    ));
    toast.error(t.reject);
  };

  const updateUser = (id: string, data: Partial<User>) => {
    setAllUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u));
    toast.success(t.userUpdated);
  };

  const deleteUser = (id: string) => {
    setAllUsers(prev => prev.filter(u => u.id !== id));
    // Also remove from winners if present
    setWinners(prev => prev.filter(w => w.id !== id));
    
    if (user?.id === id) logout();
    toast.success(t.userDeleted);
  };

  const sendMessage = (text: string) => {
    const senderName = isAdmin ? "Admin" : (user?.name || "Unknown");
    const newMsg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      user: senderName,
      text,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const deleteMessage = (id: string) => {
      setMessages(prev => prev.filter(m => m.id !== id));
      toast.success(t.msgDeleted);
  };

  const drawWinners = () => {
    const winnersList = generateRandomWinner(subscribers);
    setWinners(winnersList);
    toast.success(t.prizeBanner, { duration: 5000, icon: '🏆' });
  };

  const toggleWinner = (id: string) => {
    const targetUser = subscribers.find(u => u.id === id);
    if (!targetUser) return;

    const isAlreadyWinner = winners.some(w => w.id === id);

    if (isAlreadyWinner) {
        setWinners(prev => prev.filter(w => w.id !== id));
        toast.success(t.winnerRemoved);
    } else {
        if (winners.length >= 50) {
            toast.error(t.maxWinners);
            return;
        }
        setWinners(prev => [...prev, targetUser]);
        toast.success(t.winnerAdded, { icon: '🏆' });
    }
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      t,
      user,
      login,
      logout,
      submitPayment,
      stats: { totalRaised, subscribersCount, goal: GOAL },
      subscribers,
      messages,
      sendMessage,
      deleteMessage,
      pendingUsers,
      approveUser,
      rejectUser,
      updateUser,
      deleteUser,
      winners,
      drawWinners,
      toggleWinner,
      isAdmin,
      setIsAdmin,
      adminLogout,
      refreshUserData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// src/App.jsx
import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Orders from './components/Orders';
import Products from './components/Products';
import Categories from './components/Categories';
import Inventory from './components/Inventory';
import AdminUsers from './components/AdminUsers';
import Login from './components/Login';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊', role: ['admin', 'manager', 'viewer'] },
    { id: 'orders', name: 'Orders', icon: '📦', role: ['admin', 'manager'] },
    { id: 'products', name: 'Products', icon: '🛍️', role: ['admin', 'manager'] },
    { id: 'categories', name: 'Categories', icon: '📑', role: ['admin', 'manager'] },
    { id: 'inventory', name: 'Inventory', icon: '📦', role: ['admin', 'manager'] },
    { id: 'admin', name: 'Admin Users', icon: '👥', role: ['admin'] },
  ];

  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white shadow-lg transition-all duration-300`}>
        <div className="p-4 border-b">
          <h1 className={`text-xl font-bold ${sidebarOpen ? 'block' : 'hidden'}`}>Admin Pro</h1>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
            {sidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        <nav className="mt-4">
          {navigation.map(item => 
            user.role && item.role.includes(user.role) && (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full text-left p-3 flex items-center space-x-3 hover:bg-blue-50 ${
                  currentView === item.id ? 'bg-blue-100 border-r-4 border-blue-500' : ''
                }`}
              >
                <span>{item.icon}</span>
                {sidebarOpen && <span>{item.name}</span>}
              </button>
            )
          )}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h2 className="text-2xl font-semibold capitalize">{currentView}</h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Welcome, {user.name}</span>
            <button onClick={() => setUser(null)} className="bg-red-500 text-white px-4 py-2 rounded">
              Logout
            </button>
          </div>
        </header>

        <main className="p-6">
          {currentView === 'dashboard' && <Dashboard user={user} />}
          {currentView === 'orders' && <Orders user={user} />}
          {currentView === 'products' && <Products user={user} />}
          {currentView === 'categories' && <Categories user={user} />}
          {currentView === 'inventory' && <Inventory user={user} />}
          {currentView === 'admin' && <AdminUsers user={user} />}
        </main>
      </div>
    </div>
  );
}

export default App;
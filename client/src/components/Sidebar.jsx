import { NavLink } from 'react-router-dom';
import { Home, History, BarChart2, LogOut } from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
 const { logout } = useContext(AuthContext);

 const navLinks = [
 { name: 'Dashboard', path: '/', icon: Home },
 { name: 'History', path: '/history', icon: History },
 { name: 'Analytics', path: '/analytics', icon: BarChart2 },
 ];

 return (
 <aside className="w-64 bg-white border-r border-gray-100 flex flex-col transition-colors">
 <div className="h-16 flex items-center px-6 border-b border-gray-100 ">
 <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
 WFH Tracker
 </h1>
 </div>

 <nav className="flex-1 py-6 px-4 space-y-2">
 {navLinks.map((link) => {
 const Icon = link.icon;
 return (
 <NavLink
 key={link.path}
 to={link.path}
 className={({ isActive }) =>
 `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
 isActive
 ? 'bg-blue-50 text-blue-600 '
 : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
 }`
 }
 >
 <Icon className="w-5 h-5" />
 {link.name}
 </NavLink>
 );
 })}
 </nav>

 <div className="p-4 border-t border-gray-100 ">
 <button
 onClick={logout}
 className="flex items-center gap-3 w-full px-4 py-3 text-red-600 font-medium rounded-lg hover:bg-red-50 transition-colors"
 >
 <LogOut className="w-5 h-5" />
 Logout
 </button>
 </div>
 </aside>
 );
};

export default Sidebar;

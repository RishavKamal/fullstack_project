import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Bell } from 'lucide-react';

const Navbar = () => {
 const { user } = useContext(AuthContext);

 const getGreeting = () => {
 const hour = new Date().getHours();
 if (hour < 12) return 'Good Morning';
 if (hour < 18) return 'Good Afternoon';
 return 'Good Evening';
 };

 const getInitials = (name) => {
 return name ? name.charAt(0).toUpperCase() : 'U';
 };

 return (
 <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 transition-colors">
 <div>
 <h2 className="text-lg font-semibold text-gray-800 ">
 {getGreeting()}, {user?.username}
 </h2>
 <p className="text-sm text-gray-500 ">Let's be productive today.</p>
 </div>

 <div className="flex items-center gap-4">
 <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
 <Bell className="w-5 h-5" />
 <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white "></span>
 </button>

 <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold shadow-sm ml-2">
 {getInitials(user?.username)}
 </div>
 </div>
 </header>
 );
};

export default Navbar;

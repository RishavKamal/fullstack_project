import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Clock } from 'lucide-react';

const History = () => {
 const { user } = useContext(AuthContext);
 const [sessions, setSessions] = useState([]);

 useEffect(() => {
 const fetchHistory = async () => {
 try {
 const { data } = await axios.get('http://localhost:5000/api/worksessions/report', {
 headers: { Authorization: `Bearer ${user.token}` },
 });
 setSessions(data);
 } catch (err) {
 console.error(err);
 }
 };
 fetchHistory();
 }, [user.token]);

 const formatDate = (dateString) => {
 const options = { year: 'numeric', month: 'short', day: 'numeric' };
 return new Date(dateString).toLocaleDateString(undefined, options);
 };

 const formatTime = (dateString) => {
 const options = { hour: '2-digit', minute: '2-digit' };
 return new Date(dateString).toLocaleTimeString(undefined, options);
 };

 return (
 <div className="space-y-6 max-w-5xl mx-auto">
 <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 ">
 Work Session History
 </h2>

 <div className="card overflow-hidden">
 <div className="overflow-x-auto">
 <table className="w-full text-left text-sm text-gray-600 ">
 <thead className="bg-gray-50 text-gray-700 ">
 <tr>
 <th className="px-6 py-4 font-medium flex items-center gap-2"><Calendar className="w-4 h-4"/> Date</th>
 <th className="px-6 py-4 font-medium">Start Time</th>
 <th className="px-6 py-4 font-medium">End Time</th>
 <th className="px-6 py-4 font-medium flex items-center gap-2"><Clock className="w-4 h-4"/> Duration</th>
 <th className="px-6 py-4 font-medium">Status</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-gray-100 ">
 {sessions.map((session) => (
 <tr key={session._id} className="hover:bg-gray-50 transition-colors">
 <td className="px-6 py-4 font-medium text-gray-900 ">
 {formatDate(session.startTime)}
 </td>
 <td className="px-6 py-4">{formatTime(session.startTime)}</td>
 <td className="px-6 py-4">{session.endTime ? formatTime(session.endTime) : '-'}</td>
 <td className="px-6 py-4 font-mono">
 {session.totalHours ? session.totalHours.toFixed(2) + ' hrs' : '-'}
 </td>
 <td className="px-6 py-4">
 <span className={`px-3 py-1 rounded-full text-xs font-medium ${
 session.status === 'Completed' 
 ? 'bg-blue-100 text-blue-700 ' 
 : 'bg-green-100 text-green-700 '
 }`}>
 {session.status}
 </span>
 </td>
 </tr>
 ))}
 {sessions.length === 0 && (
 <tr>
 <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
 No work sessions found. Start working to see history!
 </td>
 </tr>
 )}
 </tbody>
 </table>
 </div>
 </div>
 </div>
 );
};

export default History;

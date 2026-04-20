import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const Analytics = () => {
 const { user } = useContext(AuthContext);
 const [data, setData] = useState([]);

 useEffect(() => {
 const fetchData = async () => {
 try {
 const res = await axios.get('http://localhost:5000/api/worksessions/report', {
 headers: { Authorization: `Bearer ${user.token}` },
 });
 
 // Group by day for simple analytics
 const grouped = res.data.reduce((acc, session) => {
 if(!session.endTime) return acc;
 const date = new Date(session.startTime).toLocaleDateString(undefined, { weekday: 'short' });
 acc[date] = (acc[date] || 0) + session.totalHours;
 return acc;
 }, {});

 const chartData = Object.keys(grouped).map(key => ({
 name: key,
 hours: Number(grouped[key].toFixed(2))
 })).reverse();

 setData(chartData);
 } catch (err) {
 console.error(err);
 }
 };
 fetchData();
 }, [user.token]);

 const CustomTooltip = ({ active, payload, label }) => {
 if (active && payload && payload.length) {
 return (
 <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100 ">
 <p className="font-medium text-gray-900 mb-1">{label}</p>
 <p className="text-blue-600 font-bold">
 {payload[0].value} <span className="text-sm font-normal text-gray-500">hours</span>
 </p>
 </div>
 );
 }
 return null;
 };

 return (
 <div className="space-y-6 max-w-5xl mx-auto">
 <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 ">
 Productivity Analytics
 </h2>

 <div className="card p-6 h-[500px]">
 <h3 className="text-lg font-semibold mb-6 text-gray-800 ">Weekly Work Hours</h3>
 {data.length === 0 ? (
 <div className="h-full flex items-center justify-center text-gray-400">
 No completed sessions to analyze yet.
 </div>
 ) : (
 <div className="w-full h-full pb-10">
 <ResponsiveContainer w="100%" h="100%">
 <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
 <defs>
 <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
 <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
 <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
 </linearGradient>
 </defs>
 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
 <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#6b7280" dy={10} />
 <YAxis axisLine={false} tickLine={false} stroke="#6b7280" dx={-10} />
 <Tooltip content={<CustomTooltip />} />
 <Area type="monotone" dataKey="hours" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorHours)" />
 </AreaChart>
 </ResponsiveContainer>
 </div>
 )}
 </div>
 </div>
 );
};

export default Analytics;

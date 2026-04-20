import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Clock, Play, Square, CheckCircle2, Circle, Trash2, Plus, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

const Dashboard = () => {
 const { user } = useContext(AuthContext);
 const [tasks, setTasks] = useState([]);
 const [newTask, setNewTask] = useState('');
 const [priority, setPriority] = useState('Medium');
 const [isWorking, setIsWorking] = useState(false);
 const [sessionTime, setSessionTime] = useState(0);
 const [errorMessage, setErrorMessage] = useState('');

 // Persist session timer
 useEffect(() => {
 let interval;
 if (isWorking) {
 interval = setInterval(() => {
 setSessionTime((prev) => prev + 1);
 }, 1000);
 }
 return () => clearInterval(interval);
 }, [isWorking]);

 useEffect(() => {
 if (isWorking) {
 localStorage.setItem('sessionStartedAt', JSON.stringify(Date.now() - sessionTime * 1000));
 }
 }, [sessionTime, isWorking]);

 useEffect(() => {
 fetchTasks();
 const storedStart = localStorage.getItem('sessionStartedAt');
 const workingState = localStorage.getItem('isWorking') === 'true';
 if (workingState && storedStart) {
 const elapsed = Math.floor((Date.now() - JSON.parse(storedStart)) / 1000);
 setSessionTime(elapsed);
 setIsWorking(true);
 }
 }, []);

 const config = {
 headers: { Authorization: `Bearer ${user.token}` },
 };

 const fetchTasks = async () => {
 try {
 const { data } = await axios.get('http://localhost:5000/api/tasks', config);
 setTasks(data);
 } catch (err) {
 console.error(err);
 }
 };

 const startSession = async () => {
 try {
 await axios.post('http://localhost:5000/api/worksessions/start', {}, config);
 setIsWorking(true);
 localStorage.setItem('isWorking', 'true');
 setSessionTime(0);
 localStorage.setItem('sessionStartedAt', JSON.stringify(Date.now()));
 } catch (err) {
 setErrorMessage(err.response?.data?.message || 'Error starting session');
 setTimeout(() => setErrorMessage(''), 3000);
 }
 };

 const endSession = async () => {
 try {
 await axios.post('http://localhost:5000/api/worksessions/end', {}, config);
 setIsWorking(false);
 localStorage.setItem('isWorking', 'false');
 localStorage.removeItem('sessionStartedAt');
 // Toast or info regarding end could be added here
 } catch (err) {
 console.error(err);
 }
 };

 const addTask = async (e) => {
 e.preventDefault();
 if (!newTask.trim()) return;
 try {
 const { data } = await axios.post('http://localhost:5000/api/tasks', { text: newTask, priority }, config);
 setTasks([data, ...tasks]);
 setNewTask('');
 } catch (err) {
 console.error(err);
 }
 };

 const toggleTask = async (id, completed) => {
 try {
 const { data } = await axios.put(`http://localhost:5000/api/tasks/${id}`, { completed: !completed }, config);
 setTasks(tasks.map((t) => (t._id === id ? data : t)));
 } catch (err) {
 console.error(err);
 }
 };

 const deleteTask = async (id) => {
 try {
 await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
 setTasks(tasks.filter((t) => t._id !== id));
 } catch (err) {
 console.error(err);
 }
 };

 const formatTime = (totalSeconds) => {
 const h = Math.floor(totalSeconds / 3600);
 const m = Math.floor((totalSeconds % 3600) / 60);
 const s = totalSeconds % 60;
 return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
 };

 const completedCount = tasks.filter((t) => t.completed).length;

 return (
 <div className="space-y-6">
 {errorMessage && (
 <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2">
 <AlertCircle className="w-5 h-5" />
 {errorMessage}
 </div>
 )}

 {/* Stats Row */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 <div className="card flex items-center justify-between">
 <div>
 <p className="text-gray-500 text-sm font-medium">Work Status</p>
 <div className="flex items-center gap-2 mt-2">
 <span className={clsx("w-3 h-3 rounded-full animate-pulse", isWorking ? "bg-green-500" : "bg-gray-400")}></span>
 <span className="font-semibold text-lg">{isWorking ? 'Working' : 'Not Working'}</span>
 </div>
 </div>
 </div>

 <div className="card flex items-center justify-between">
 <div>
 <p className="text-gray-500 text-sm font-medium">Tasks Completed</p>
 <p className="font-semibold text-2xl mt-1">{completedCount} / {tasks.length}</p>
 </div>
 <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
 <CheckCircle2 className="w-6 h-6" />
 </div>
 </div>

 <div className="card flex items-center justify-between">
 <div>
 <p className="text-gray-500 text-sm font-medium">Session Time</p>
 <p className="font-semibold text-2xl mt-1 font-mono">{formatTime(sessionTime)}</p>
 </div>
 <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
 <Clock className="w-6 h-6" />
 </div>
 </div>
 </div>

 {/* Main Content */}
 <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
 {/* Timer Control */}
 <div className="card col-span-1 flex flex-col items-center justify-center py-10 min-h-[300px]">
 <div className={clsx("w-48 h-48 rounded-full border-8 flex items-center justify-center mb-8 transition-colors", 
 isWorking ? "border-green-500 text-green-500" : "border-gray-200 text-gray-400")}>
 <span className="text-4xl font-mono">{formatTime(sessionTime)}</span>
 </div>

 {!isWorking ? (
 <button onClick={startSession} className="btn-primary w-full max-w-xs flex items-center justify-center gap-2">
 <Play className="w-5 h-5" /> Start Work
 </button>
 ) : (
 <button onClick={endSession} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium active:scale-95 transition-all w-full max-w-xs flex items-center justify-center gap-2">
 <Square className="w-5 h-5" /> End Work
 </button>
 )}
 </div>

 {/* Task Manager */}
 <div className="card col-span-2 flex flex-col h-[500px]">
 <h3 className="text-lg font-bold mb-4">Your Tasks ({tasks.length})</h3>
 
 <form onSubmit={addTask} className="flex gap-2 mb-6">
 <input
 type="text"
 value={newTask}
 onChange={(e) => setNewTask(e.target.value)}
 placeholder="What needs to be done?"
 className="input-field flex-1"
 />
 <select 
 value={priority}
 onChange={(e) => setPriority(e.target.value)}
 className="input-field w-32"
 >
 <option value="High">High</option>
 <option value="Medium">Medium</option>
 <option value="Low">Low</option>
 </select>
 <button type="submit" className="btn-primary flex items-center justify-center px-4">
 <Plus className="w-5 h-5" />
 </button>
 </form>

 <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
 {tasks.length === 0 ? (
 <div className="h-full flex flex-col items-center justify-center text-gray-400">
 <CheckCircle2 className="w-12 h-12 mb-2 opacity-50" />
 <p>No tasks yet. Add one above!</p>
 </div>
 ) : (
 tasks.map((task) => (
 <div key={task._id} className={clsx("p-4 rounded-lg flex items-center justify-between border-l-4 transition-all hover:bg-gray-50",
 task.priority === 'High' ? 'border-red-500 bg-white ' :
 task.priority === 'Medium' ? 'border-yellow-500 bg-white ' : 'border-green-500 bg-white ',
 task.completed ? 'opacity-50' : 'shadow-sm'
 )}>
 <div className="flex items-center gap-3 flex-1 overflow-hidden">
 <button onClick={() => toggleTask(task._id, task.completed)} className="text-blue-500 hover:scale-110 transition-transform">
 {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
 </button>
 <span className={clsx("truncate text-gray-900 ", task.completed && "line-through text-gray-500 ")}>
 {task.text}
 </span>
 </div>
 <button onClick={() => deleteTask(task._id)} className="text-gray-400 hover:text-red-500 transition-colors ml-4 p-2 rounded-full hover:bg-red-50">
 <Trash2 className="w-5 h-5" />
 </button>
 </div>
 ))
 )}
 </div>
 </div>
 </div>
 </div>
 );
};

export default Dashboard;

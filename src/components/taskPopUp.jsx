import close from '../assets/Close_round.svg'
import { useState } from 'react';
import done from "../assets/Done_round.svg"
import Task from '../models/tasks'; // Import Task class

const TaskPop = ({ setIsTaskPopUpOpen, currentBoard, setBoards }) => {
    const [showDropdown, setShowDropdown] = useState(false);
    const [selectedTags, setSelectedTags] = useState([]);
    const [title, setTitle] = useState('');
    const [cover, setCover] = useState(null);
    const [status, setStatus] = useState('Backlog');

    const tagOptions = [
        { id: 1, name: 'Concept' },
        { id: 2, name: 'Technical' },
        { id: 3, name: 'Design' },
        { id: 4, name: 'Front-End' }
    ];

    const toggleTag = (tag) => {
        setSelectedTags(prev => {
            const exists = prev.some(item => item.id === tag.id);
            if (exists) {
                return prev.filter(item => item.id !== tag.id);
            } else {
                return [...prev, tag];
            }
        });
    };

    const displaySelectedTags = () => {
        if (selectedTags.length === 0) {
            return <span className="text-gray-400">Select Tags</span>;
        }
        return selectedTags.map(tag => (
            <span key={tag.id} className={`px-2 py-1 text-[10px] rounded ${
                tag.id === 1 ? 'bg-[#F9E3E2] text-[#752522]' : 
                tag.id === 2 ? 'bg-[#DEE9FC] text-[#253985]' : 
                tag.id === 3 ? 'bg-[#FDF9C9] text-[#C18D30]' : 
                'bg-[#E2FBE8] text-[#285231]'
            }`}>
                {tag.name}
            </span>
        ));
    };

    const saveTask = () => {
        if (!title.trim()) {
            alert("Please enter a task title");
            return;
        }

        // Generate a unique ID
        const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        // Create new task using the Task class
        const newTask = new Task(title, taskId, status);
        
        // Add background if set
        if (cover) {
            newTask.background = cover;
        }
        
        // Add tags
        selectedTags.forEach(tag => {
            newTask.addTag(tag);
        });

        // Update the board with the new task
        if (currentBoard && setBoards) {
            setBoards(prevBoards => 
                prevBoards.map(board => 
                    board.id === currentBoard.id 
                        ? { ...board, tasks: [...board.tasks, newTask] }
                        : board
                )
            );
        }

        console.log("Task saved:", newTask);
        setIsTaskPopUpOpen(false);
    };

    const Dropdown = () => {
        return (
            <ul className="absolute top-[100%] left-0 w-full bg-[#2A2D32] border border-[#3A3E44] rounded-[10px] mt-1 p-2 z-10 max-h-[200px] overflow-y-auto no-scrollbar">
                {tagOptions.map(tag => (
                    <li 
                        key={tag.id}
                        className={`p-2 hover:bg-[#3A3E44] rounded cursor-pointer flex justify-between items-center mb-1
                            ${selectedTags.some(item => item.id === tag.id) ? 'ring-2 ring-blue-500' : ''}`}
                        onClick={() => toggleTag(tag)}
                    >
                        <span className={`px-2 py-1 rounded ${
                            tag.id === 1 ? 'bg-[#F9E3E2] text-[#752522]' : 
                            tag.id === 2 ? 'bg-[#DEE9FC] text-[#253985]' : 
                            tag.id === 3 ? 'bg-[#FDF9C9] text-[#C18D30]' : 
                            'bg-[#E2FBE8] text-[#285231]'
                        }`}>
                            {tag.name}
                        </span>
                        {selectedTags.some(item => item.id === tag.id) && (
                            <span className="text-blue-500">✓</span>
                        )}
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <div className="fixed inset-0 flex justify-center bg-black/50 z-50">
            <div className="h-[520px] w-[400px] rounded-[20px] p-[15px] bg-[#2A2D32] mt-[40px] mb-auto">
                <div className='flex justify-between items-center mb-[20px]'>
                    <span className="text-white font-semibold">Create New Task</span>
                    <img src={close} alt="Close" className="w-[20px] h-[20px] cursor-pointer" onClick={()=>setIsTaskPopUpOpen(false)}/>
                </div>

                {/* Cover Image Section */}
                <div 
                    className={`w-full h-[100px] mb-[20px] rounded-[10px] p-[10px] border-2 border-[#3A3E44] flex items-center justify-center text-white gap-2 bg-cover bg-center cursor-pointer`}
                    style={{ 
                        backgroundImage: cover ? `url(${cover})` : 'none',
                        backgroundColor: !cover ? '#1E2024' : 'transparent'
                    }}
                >
                    <span 
                        className="text-center bg-[#253985] px-4 py-2 rounded-[20px] text-sm hover:bg-[#2f44a8] transition-colors" 
                        onClick={() => setCover(`https://picsum.photos/400/200?random=${Math.random()}`)}
                    >
                        Random Cover
                    </span>
                    {cover && (
                        <span 
                            className="bg-[#752522] px-4 py-2 rounded-[20px] text-sm hover:bg-[#8f2e2a] transition-colors" 
                            onClick={() => setCover(null)}
                        >
                            Remove
                        </span>
                    )}
                </div>

                {/* Task Title Input */}
                <div className="mb-4">
                    <h2 className="text-[14px] mb-2 text-white font-medium">Task Name *</h2>
                    <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter task title..."
                        className="w-full p-3 rounded-[10px] border border-[#3A3E44] outline-0 bg-[#1E2024] text-white placeholder-gray-500 focus:border-blue-500 transition-colors"
                        autoFocus
                    />
                </div>

                {/* Status Dropdown */}
                <div className="mb-4">
                    <span className='text-[14px] mb-2 block text-white font-medium'>Status</span>
                    <select 
                        name="status" 
                        className="w-full p-3 rounded-[10px] border-2 border-[#3A3E44] bg-[#1E2024] text-white outline-0 focus:border-blue-500 transition-colors"
                        value={status} 
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="Backlog">⚪ Backlog</option>
                        <option value="In Progress">🟡 In Progress</option>
                        <option value="In Review">🟠 In Review</option>
                        <option value="Completed">🟢 Completed</option>
                    </select>
                </div>

                {/* Tags Section */}
                <div className="mb-6">
                    <h2 className="text-[14px] mb-2 text-white font-medium">Tags</h2>
                    <div 
                        className="relative w-full" 
                        onMouseEnter={() => setShowDropdown(true)}
                        onMouseLeave={() => setShowDropdown(false)}
                    >
                        <div className='min-h-[45px] w-full flex flex-wrap gap-2 items-center rounded-[10px] p-2 border-2 border-[#3A3E44] hover:border-blue-500 cursor-pointer transition-colors bg-[#1E2024]'>
                            {displaySelectedTags()}
                            {selectedTags.length === 0 && (
                                <span className="text-gray-400 text-sm">Click to select tags</span>
                            )}
                        </div>
                        {showDropdown && <Dropdown />}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className='flex gap-3'>
                    <button
                        className="flex items-center gap-2 bg-[#253985] hover:bg-[#2f44a8] rounded-[20px] px-6 py-2 text-white transition-colors"
                        onClick={saveTask}
                    >
                        <span>Save</span>
                        <img src={done} alt="save" className="w-4 h-4" />
                    </button>
                    <button
                        className="px-6 py-2 border-2 border-[#3A3E44] hover:border-[#7E878D] rounded-[20px] text-white transition-colors"
                        onClick={() => setIsTaskPopUpOpen(false)}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskPop;
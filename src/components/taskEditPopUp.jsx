import close from '../assets/Close_round.svg'
import { useState, useEffect } from 'react';
import done from "../assets/Done_round.svg"

const TaskEditPopUp = ({ setIsEditPopUpOpen, task, currentBoard, setBoards }) => {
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

    // Initialize form with existing task data
    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setCover(task.background || null);
            setStatus(task.status);
            setSelectedTags(task.tags || []);
        }
    }, [task]);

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

        // Update the board with the edited task
        if (currentBoard && setBoards) {
            setBoards(prevBoards => 
                prevBoards.map(board => 
                    board.id === currentBoard.id 
                        ? {
                            ...board,
                            tasks: board.tasks.map(t =>
                                t.id === task.id
                                    ? {
                                        ...t,
                                        title,
                                        status,
                                        background: cover,
                                        tags: selectedTags
                                    }
                                    : t
                            )
                        }
                        : board
                )
            );
        }

        console.log("Task updated:", { ...task, title, status, background: cover, tags: selectedTags });
        setIsEditPopUpOpen(false);
    };

    const deleteTask = () => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            if (currentBoard && setBoards) {
                setBoards(prevBoards =>
                    prevBoards.map(board =>
                        board.id === currentBoard.id
                            ? {
                                ...board,
                                tasks: board.tasks.filter(t => t.id !== task.id)
                            }
                            : board
                    )
                );
            }
            console.log("Task deleted:", task.id);
            setIsEditPopUpOpen(false);
        }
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
            <div className="h-auto max-h-[90vh] w-[400px] rounded-[20px] bg-[#2A2D32] mt-[40px] mb-auto overflow-hidden flex flex-col">
                {/* Fixed Header */}
                <div className='flex justify-between items-center p-[15px] border-b border-[#3A3E44] sticky top-0 bg-[#2A2D32] z-10'>
                    <span className="text-white font-semibold">Edit Task</span>
                    <img src={close} alt="Close" className="w-[20px] h-[20px] cursor-pointer" onClick={()=>setIsEditPopUpOpen(false)}/>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto no-scrollbar flex-1 p-[15px]">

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
                </div>

                {/* Action Buttons - Fixed at bottom */}
                <div className='flex flex-col gap-3 p-[15px] border-t border-[#3A3E44] bg-[#2A2D32]'>
                    <div className='flex gap-3'>
                        <button
                            className="flex-1 flex items-center justify-center gap-2 bg-[#253985] hover:bg-[#2f44a8] rounded-[20px] px-6 py-2 text-white transition-colors"
                            onClick={saveTask}
                        >
                            <span>Save Changes</span>
                            <img src={done} alt="save" className="w-4 h-4" />
                        </button>
                        <button
                            className="flex-1 bg-[#752522] hover:bg-[#8f2e2a] rounded-[20px] px-6 py-2 text-white transition-colors"
                            onClick={deleteTask}
                        >
                            Delete Task
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TaskEditPopUp;

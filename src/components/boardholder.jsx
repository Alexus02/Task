import { useContext } from "react";
import { ThemeContext } from "../models/ThemeContext";
import { BoardContext } from "../models/boardContext";
import TaskPop from "./taskPopUp";
import TaskEditPopUp from "./taskEditPopUp";
import DeleteBoardPopUp from "./DeleteBoardPopUp";
import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import DroppableColumn from "./DroppableColumn";
import Card from "./taskCard";

const Boardholder = () => {
    const { theme} = useContext(ThemeContext);
    const { boards, setBoards } = useContext(BoardContext);
    const [isTaskPopUpOpen, setIsTaskPopUpOpen] = useState(false);
    const [isEditPopUpOpen, setIsEditPopUpOpen] = useState(false);
    const [isDeleteBoardPopUpOpen, setIsDeleteBoardPopUpOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [activeId, setActiveId] = useState(null);
    const [activeTask, setActiveTask] = useState(null);

    const sensors = useSensors(
      useSensor(PointerSensor, {
        activationConstraint: {
          distance: 8,
        },
      }),
      useSensor(KeyboardSensor)
    );

    const currentBoard = boards.find(board => board.isActive);
    
    const openTaskPopUp = () => {
      if(currentBoard){
        setIsTaskPopUpOpen(true);
      } else {
        alert("Please select an active board before adding a task.");
      }
    }

    const handleEditTask = (task) => {
      setSelectedTask(task);
      setIsEditPopUpOpen(true);
    };

    const handleDeleteBoard = () => {
      setIsDeleteBoardPopUpOpen(true);
    };

    const handleDragStart = (event) => {
      const { active } = event;
      setActiveId(active.id);
      
      // Find the active task for the overlay
      if (currentBoard) {
        const task = currentBoard.tasks.find(t => t.id === active.id);
        setActiveTask(task);
      }
    };

    const handleDragEnd = (event) => {
      const { active, over } = event;
      setActiveId(null);
      setActiveTask(null);

      if (!over || !currentBoard) return;

      const taskId = active.id;
      const overId = over.id;

      // Map column IDs to status
      const statusMap = {
        "backlog-tasks": "Backlog",
        "in-progress-tasks": "In Progress",
        "in-review-tasks": "In Review",
        "completed-tasks": "Completed",
      };

      // Check if we're dropping on a column
      const newStatus = statusMap[overId];
      
      if (newStatus) {
        // Update task status when dropped on a column
        setBoards(prevBoards =>
          prevBoards.map(board =>
            board.id === currentBoard.id
              ? {
                  ...board,
                  tasks: board.tasks.map(task =>
                    task.id === taskId ? { ...task, status: newStatus } : task
                  ),
                }
              : board
          )
        );
      } else {
        // Handle reordering within the same column
        const activeTask = currentBoard.tasks.find(t => t.id === taskId);
        const overTask = currentBoard.tasks.find(t => t.id === overId);
        
        if (activeTask && overTask && activeTask.status === overTask.status) {
          // Get tasks in the same column
          const columnTasks = currentBoard.tasks
            .filter(t => t.status === activeTask.status)
            .sort((a, b) => {
              // Maintain order based on original array index
              return currentBoard.tasks.indexOf(a) - currentBoard.tasks.indexOf(b);
            });
          
          const oldIndex = columnTasks.findIndex(t => t.id === taskId);
          const newIndex = columnTasks.findIndex(t => t.id === overId);
          
          if (oldIndex !== -1 && newIndex !== -1) {
            const reorderedColumnTasks = arrayMove(columnTasks, oldIndex, newIndex);
            
            // Update the board with reordered tasks
            setBoards(prevBoards =>
              prevBoards.map(board =>
                board.id === currentBoard.id
                  ? {
                      ...board,
                      tasks: [
                        ...board.tasks.filter(t => t.status !== activeTask.status),
                        ...reorderedColumnTasks
                      ]
                    }
                  : board
              )
            );
          }
        }
      }
    };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className={`flex-1 h-full flex flex-row overflow-x-auto md:grid md:grid-cols-4 gap-[15px] snap-x snap-mandatory scroll-smooth md:scroll-auto no-scrollbar ${theme === "dark" ? "bg-[#3A3E44]" : "bg-[#DEE9FC]"} rounded-[20px] ml-[20px] p-[20px]`}>
        <DroppableColumn
          id="backlog-tasks"
          title="Backlog"
          color="text-blue-500"
          tasks={currentBoard ? currentBoard.tasks.filter(task => task.status === "Backlog") : []}
          theme={theme}
          onAddTask={openTaskPopUp}
          onEditTask={handleEditTask}
        />

        <DroppableColumn
          id="in-progress-tasks"
          title="In Progress"
          color="text-yellow-500"
          tasks={currentBoard ? currentBoard.tasks.filter(task => task.status === "In Progress") : []}
          theme={theme}
          onAddTask={openTaskPopUp}
          onEditTask={handleEditTask}
        />

        <DroppableColumn
          id="in-review-tasks"
          title="In Review"
          color="text-violet-500"
          tasks={currentBoard ? currentBoard.tasks.filter(task => task.status === "In Review") : []}
          theme={theme}
          onAddTask={openTaskPopUp}
          onEditTask={handleEditTask}
        />

        <DroppableColumn
          id="completed-tasks"
          title="Completed"
          color="text-green-500"
          tasks={currentBoard ? currentBoard.tasks.filter(task => task.status === "Completed") : []}
          theme={theme}
          onAddTask={openTaskPopUp}
          onEditTask={handleEditTask}
        />

        {isTaskPopUpOpen && (
          <TaskPop 
            setIsTaskPopUpOpen={setIsTaskPopUpOpen} 
            currentBoard={currentBoard}
            setBoards={setBoards}
          />
        )}

        {isEditPopUpOpen && selectedTask && (
          <TaskEditPopUp
            setIsEditPopUpOpen={setIsEditPopUpOpen}
            task={selectedTask}
            currentBoard={currentBoard}
            setBoards={setBoards}
          />
        )}

        {isDeleteBoardPopUpOpen && currentBoard && (
          <DeleteBoardPopUp
            setIsDeleteBoardPopUpOpen={setIsDeleteBoardPopUpOpen}
            currentBoard={currentBoard}
            setBoards={setBoards}
          />
        )}
      </div>

      <button
        onClick={handleDeleteBoard}
        disabled={!currentBoard}
        className={`fixed bottom-[30px] right-[30px] px-4 py-2 rounded-[20px] text-white font-medium transition-all z-40 ${
          currentBoard
            ? 'bg-[#752522] hover:bg-[#8f2e2a] cursor-pointer'
            : 'bg-gray-500 cursor-not-allowed opacity-50'
        }`}
      >
        Delete Board
      </button>
      
      <DragOverlay>
        {activeId && activeTask ? (
          <div className="scale-105 opacity-90 shadow-2xl">
            <Card task={activeTask} />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default Boardholder;
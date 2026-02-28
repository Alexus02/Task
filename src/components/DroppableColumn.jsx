import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Card from "./taskCard";
import plus from "../assets/Add_round.svg";

const DroppableColumn = ({ 
  id, 
  title, 
  color, 
  tasks, 
  theme, 
  onAddTask,
  onEditTask
}) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className="h-full overflow-hidden w-full md:w-auto snap-center md:snap-none shrink-0 md:shrink">
      <h1 className={`text-[20px] font-semibold mb-[10px] ${theme === "dark" ? "text-[#fff]" : "text-[#3A3E44]"}`}>
        <ul className="list-disc list-inside">
          <li className={`marker:${color}`}>{title}{tasks.length > 0 ? `(${tasks.length})` : ''}</li>
        </ul>
      </h1>

      <SortableContext
        items={tasks.map(t => t.id)}
        strategy={verticalListSortingStrategy}
      >
        <div
          ref={setNodeRef}
          className={`overflow-y-scroll no-scrollbar h-[calc(100%-50px)] transition-all rounded-lg ${
            isOver ? "bg-blue-200 bg-opacity-30" : ""
          }`}
        >
          {tasks.length > 0 ? (
            tasks.map((task, index) => (
              <Card 
                key={task.id || index} 
                task={task}
                onEditClick={onEditTask}
              />
            ))
          ) : (
            <div className="text-gray-400 p-[10px]">No tasks</div>
          )}

          {id === "backlog-tasks" && (
            <div
              className="w-full p-[10px] flex justify-between rounded-[10px] bg-blue-400 cursor-pointer"
              onClick={onAddTask}
            >
              <span>Add new task card</span>
              <img src={plus} alt="Add" />
            </div>
          )}
        </div>
      </SortableContext>
    </div>
  );
};

export default DroppableColumn;

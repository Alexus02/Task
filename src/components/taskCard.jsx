import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useState } from "react";

const Card = ({ task, onEditClick }) => {
    const { 
      attributes, 
      listeners, 
      setNodeRef, 
      transform, 
      transition, 
      isDragging
    } = useSortable({
        id: task.id,
        data: {
          type: "task",
          task
        }
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        zIndex: isDragging ? 999 : 'auto',
    };

    const handleCardClick = (e) => {
        // Only trigger edit if not dragging
        if (!isDragging) {
            onEditClick(task);
        }
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            onClick={handleCardClick}
            className={`w-full p-[10px] mb-[10px] rounded-[10px] bg-[#2A2D32] cursor-grab active:cursor-grabbing select-none transition-all ${
                isDragging ? "ring-2 ring-blue-400 shadow-lg scale-105" : "hover:shadow-md hover:bg-[#323539]"
            }`}
        >
            {task.background && (
                <img 
                    src={task.background} 
                    alt="Task cover" 
                    className="w-full h-[100px] object-cover rounded-[10px] mb-[10px]"
                />
            )}
            <span className="text-white font-medium">{task.title}</span>
            <div className="flex gap-1 mt-[5px] flex-wrap">
                {task.tags && task.tags.map(tag => (
                    <span 
                        key={tag.id} 
                        className={`px-2 py-1 text-[10px] rounded ${
                            tag.id === 1 ? 'bg-[#F9E3E2] text-[#752522]' : 
                            tag.id === 2 ? 'bg-[#DEE9FC] text-[#253985]' : 
                            tag.id === 3 ? 'bg-[#FDF9C9] text-[#C18D30]' : 
                            'bg-[#E2FBE8] text-[#285231]'
                        }`}
                    >
                        {tag.name}
                    </span>
                ))}
            </div>
           
        </div>
    );
}   

export default Card;
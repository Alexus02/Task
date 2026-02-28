import { useState } from 'react'
import menu from '../assets/Menu.svg'
import addboard from '../assets/Add_round_fill.svg'
import { Board } from '../models/board';
import { logos } from '../models/logos';
import Popup from './BoardPopUp';
import dark from '../assets/Moon_fill.svg'
import light from '../assets/Sun_fill.svg'
import { useContext } from 'react';
import { ThemeContext } from '../models/ThemeContext';
import close from   '../assets/Close_round.svg'
import { BoardContext } from '../models/boardContext';

const Sidebar = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isPopUpOpen, setIsPopUpOpen] = useState(false);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { boards, setBoards } = useContext(BoardContext);
    
    
   // This will be replaced with actual data in the future
   
    const width = isExpanded ? "w-[200px]" : "w-[50px]";
    const showText = isExpanded; 
    

    const createBoards = (boardData) => {
        let idcounter = boards.length + 1;
        let logoIndex = Math.floor(Math.random() * logos.length);
        const newboard = new Board(boardData.name, idcounter, boardData.icon);
        setBoards(prevBoards => [...prevBoards, newboard]);
    }
    
    const handleBoardClick = (clickedBoard) => {
        setBoards(prevBoards => 
            prevBoards.map(board => ({
                ...board,
                isActive: board.id === clickedBoard.id ? !board.isActive : false
            }))
        );
    };
    
    return (
        <div className={`${width} ${theme === "dark" ? "text-white" : "text-black"} h-screen transition-all duration-300 gap-2 flex flex-col justify-between items-start pb-[20px] pt-[10px] shrink-0`}>
            <div className={`${showText ? "[&>div>span]:block" : "[&>div>span]:hidden"} [&>span]:transition-all [&>span]:duration-300 [&>div]:flex [&>div]:items-center [&>div]:gap-2`}>
            <div onClick={() => setIsExpanded(!isExpanded)} className="cursor-pointer mr-[10px]">
                <img src={` ${isExpanded ? close : menu}`} alt="Menu" className={`w-[25px] h-[25px] ${theme === "dark" ? "bg-[#191B1F]" : "bg-[#253985] rounded-[40px] p-[2px]"}`}/>
                
            </div>
            
            {boards.map((board) => (
                <div key={board.id} className={`mt-[5px] mb-[5px] ml-[5px] mr-[5px] flex items-center gap-2 p-[5px] rounded-[50px] cursor-pointer hover:border-[#253985] border-2 ${theme === "dark" ? "bg-[#191B1F]" : "bg-white"} ${board.isActive ? "border-[#253985]" : "border-transparent"}`} 
                onClick={() => handleBoardClick(board)}>
                    <img src={board.icon} alt={board.name} className="w-[25px] h-[25px]"/>
                    <span className='overflow-hidden'>{board.name}</span>
                </div>
            ))}
            
            <div onClick={() => setIsPopUpOpen(true)} className="cursor-pointer mt-[5px] mb-[5px] ml-[5px] mr-[5px] ">
                <img src={addboard} alt="Add Board" className="w-[30px] h-[30px]"/>
                <span>Add new board</span>
            </div>
            </div>
            <div className="flex justify-center items-end mt-auto mb-[20px] h-auto">
                {isExpanded ? (
                    // Expanded theme toggle with both options
                    <div className={`flex w-full justify-between p-[10px] ${theme === "dark" ? "bg-[#3A3E44]" : "bg-[#DEE9FC]"} rounded-[15px]`}>
                        <span 
                            onClick={() => toggleTheme("dark")} 
                            className={`flex items-center gap-2 cursor-pointer p-[5px] rounded-[10px] w-[50%] ${theme === "dark" ? "bg-[#191B1F]" : ""}`}
                        >
                            <img src={dark} alt="Dark Theme" className="w-[20px] h-[20px]"/>
                            <span>Dark</span>
                        </span>
                        
                        <span 
                            onClick={() => toggleTheme("light")} 
                            className={`flex items-center gap-2 cursor-pointer p-[5px] w-[50%] rounded-[10px] ${theme === "light" ? "bg-[#fff]" : ""}`}
                        >
                            <img src={light} alt="Light Theme" className="w-[20px] h-[20px]"/>
                            <span>Light</span>
                        </span>
                    </div>
                ) : (
                    // Collapsed theme toggle - single centered icon based on current theme
                    <div 
                        onClick={() => toggleTheme(theme === "dark" ? "light" : "dark")}
                        className={`p-[8px] ${theme === "dark" ? "bg-[#3A3E44]" : "bg-[#DEE9FC]"} rounded-full cursor-pointer`}
                    >
                        {theme === "dark" ? (
                            <img src={light} alt="Switch to Light" className="w-[20px] h-[20px]"/>
                        ) : (
                            <img src={dark} alt="Switch to Dark" className="w-[20px] h-[20px]"/>
                        )}
                    </div>
                )}
            </div>
            
            {isPopUpOpen && <Popup createBoards={createBoards} setIsPopUpOpen={setIsPopUpOpen}/>}
        </div>
    );
}

export default Sidebar;
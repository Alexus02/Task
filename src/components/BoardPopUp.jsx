import close from '../assets/Close_round.svg'
import { logos } from '../models/logos';
import { useState } from 'react';
import Done from '../assets/Done_round.svg'
const Popup = ({createBoards, setIsPopUpOpen}) => {

    const [selectedIcon, setSelectedIcon] = useState(null);
    const [isNameEntered, setIsNameEntered] = useState(true);
     // This state will be used to check if the board name is entered or not


    const updateBoards = () => {
    const boardNameInput = document.getElementById("board-name");
    const boardName = boardNameInput.value.trim();
    if (boardName === "") {
        setIsNameEntered(false);
        return;

    }
    else if (selectedIcon === null) {
        alert("Please select an icon for the board.");
        return;
    }
    else {        setIsNameEntered(true);
        const newBoard = {
            name: boardName,
            icon: logos[selectedIcon],
        };
 
        createBoards(newBoard);

       
        setIsPopUpOpen(false);



}
    }
    return (
        <div className="fixed w-[400px]  bg-[#2A2D32] top-[calc(50%-200px)] left-[calc(50%-200px)]  p-4 flex flex-col gap-3 [&>*]:transition-all [&>*]:duration-900 [&>*]:ease-in-out rounded-[30px] px-[32px] pt-[25px] pb-[32px]">
            <div className="flex justify-between items-center w-full mb-[20px] ">
                <h1 className='m-[0] p-[0]'>New board</h1>
                <span onClick={() => setIsPopUpOpen(false)}>
                    <img src={close} alt="Close" className="w-6 h-6"/>
                </span>
            </div>
            <div className="flex flex-col gap-2 items-start w-full">
                <label htmlFor="board-name">Board Name: {!isNameEntered&&<span className="text-red-500">Please enter a board name</span>}</label>
                <input type="text" id="board-name" placeholder="Eg: Board name" name="board-name" className='w-[300px] rounded-[10px] p-2 border-[#7E878D] border-1 outline-none text-[#7E878D] bg-[#2A2D32]'/>
            </div>
            <div>
                <label htmlFor="board-icon">Board Icon:</label>
                <div className="flex gap-2 flex-wrap mt-2">
                {logos.map((logo, index) => (
                    <div key={index} >

                        <label htmlFor={`icon${index}`} onClick={() => (setSelectedIcon(index))} className={`cursor-pointer rounded-full block border-3  ${selectedIcon === index ? "border-[#253985]  " : "border-[#2A2D32]"} `}>

                        <input type="radio" id={`icon${index}`} name="board-icon" value={index} className="hidden"/>
                        
                            <img src={logo} alt={`Icon ${index}`} className="w-[30px] h-[30px] m-[2px]"/>
                        </label>
                    </div>
                ))}
                </div>

                
            </div>
            <div className='flex justify-between w-full mt-4'>
                <button className="flex items-center gap-2 bg-[#253985] rounded-[45px] h-[40px] text-white rounded-[10px] px-4 py-2" onClick={()=>updateBoards()}><span>Create Board</span><img src={Done}/></button>
                <button className='h-[40px] border-2 border-[#7E878D] rounded-[40px] px-4 py-2 flex items-center justify-center' onClick={() => setIsPopUpOpen(false)}>Cancel</button>
            </div>
            </div>
    )}

    export default Popup;
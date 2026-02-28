import close from '../assets/Close_round.svg'
import done from "../assets/Done_round.svg"

const DeleteBoardPopUp = ({ setIsDeleteBoardPopUpOpen, currentBoard, setBoards }) => {
    const handleDeleteBoard = () => {
        if (currentBoard && setBoards) {
            setBoards(prevBoards =>
                prevBoards.filter(board => board.id !== currentBoard.id)
            );
        }
        console.log("Board deleted:", currentBoard.id);
        setIsDeleteBoardPopUpOpen(false);
    };

    return (
        <div className="fixed inset-0 flex justify-center items-center bg-black/50 z-50">
            <div className="w-[400px] rounded-[20px] p-[20px] bg-[#2A2D32]">
                <div className='flex justify-between items-center mb-[20px]'>
                    <span className="text-white font-semibold text-lg">Delete Board</span>
                    <img src={close} alt="Close" className="w-[20px] h-[20px] cursor-pointer" onClick={()=>setIsDeleteBoardPopUpOpen(false)}/>
                </div>

                <p className="text-gray-300 mb-[30px]">
                    Are you sure you want to delete <span className="font-semibold text-white">"{currentBoard?.name}"</span>? This action cannot be undone.
                </p>

                <div className='flex gap-3'>
                    <button
                        className="flex-1 flex items-center justify-center gap-2 bg-[#752522] hover:bg-[#8f2e2a] rounded-[20px] px-6 py-2 text-white transition-colors"
                        onClick={handleDeleteBoard}
                    >
                        <span>Delete Board</span>
                        <img src={done} alt="delete" className="w-4 h-4" />
                    </button>
                    <button
                        className="flex-1 px-6 py-2 border-2 border-[#3A3E44] hover:border-[#7E878D] rounded-[20px] text-white transition-colors"
                        onClick={() => setIsDeleteBoardPopUpOpen(false)}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteBoardPopUp;

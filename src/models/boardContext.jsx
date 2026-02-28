import {useState,createContext} from 'react';

export const BoardContext = createContext();

export const BoardProvider = ({ children }) => {
    const [boards, setBoards] = useState([]); 

    return (
        <BoardContext.Provider value={{ boards, setBoards }}>
            {children}
        </BoardContext.Provider>
    );
}

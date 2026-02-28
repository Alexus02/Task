import { useContext } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Boardholder from './components/boardholder'
import { ThemeContext } from './models/ThemeContext'
import { BoardProvider} from './models/boardContext'



function App() {
  const { theme} = useContext(ThemeContext);
 
  const background = theme === "dark" ? "bg-[#191B1F]" : "";


  return (

    <BoardProvider>
      <main className={`${background} h-screen p-[20px] flex flex-row fixed w-full [&_*]:transition-colors [&_*]:duration-300 [&_*]:ease-in-out`}>
  
      <Sidebar />
      <Boardholder />

    </main>
    </BoardProvider>
  )
}

export default App

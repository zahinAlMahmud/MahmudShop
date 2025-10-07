import Navbar from "./compoents/Navbar/Navbar"
import SideBar from "./compoents/SideBar/SideBar";

const App = ()=>{
  return(
    <div className="flex flex-row">
      <Navbar/>
      <SideBar/>
    </div>
  )
}
export default App;
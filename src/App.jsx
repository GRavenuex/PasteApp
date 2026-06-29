import {createBrowserRouter} from 'react-router-dom'
import Navbar from './components/Navbar';
import './App.css'
import Viewpaste from './components/Viewpaste';
import Home from './components/Home';
import Paste from './components/Paste';
import { RouterProvider } from 'react-router-dom';
const router = createBrowserRouter(
  [
  {
    path:"/",
    element:
    <div>
      <Navbar/>
      <Home/>

    </div>
  },
  {
    path:"/pastes",
    element:
    <div>
      <Navbar/>
      <Paste/>

    </div>
  },
  {
    path:"/pastes/:id",
    element:
    <div>
      <Navbar/>
      <Viewpaste/>

    </div>
  },
]
);


function App() {
 

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  );
}

export default App

import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment } from './appstore/slices/counterSlice'
import Login from './components/login';
import Register from './components/Register';
import Navbar from './components/Navbar';


function App() {
  const count = useSelector(state => state.counter.value);
  const dispatch=useDispatch();
  return (
    <>
      <Navbar />
      <Login />
      <Register /> 
      <p className='btn btn-accent btn-outline' onClick={()=>dispatch(increment())}>{count}</p>
    </>
  )
}

export default App

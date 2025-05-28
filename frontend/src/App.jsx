import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { increment } from './appstore/slices/counterSlice'


function App() {
  const count = useSelector(state => state.counter.value);
  const dispatch=useDispatch();
  return (
    <>
      <p className='btn btn-accent btn-outline' onClick={()=>dispatch(increment())}>{count}</p>
    </>
  )
}

export default App

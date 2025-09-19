
import { useCountersuper } from "../hooks/useCounter"




export const MyCounterApp = () => {
   // const { counter1: counter2 } = useCountersuper()
    const { counter1, handleeAdd, handlereset, handlesustract} = useCountersuper() 
    
   
  return (
    <div>
        
        
    {/*}    <h1>counter: {counter1} - {counter2}</h1>  */}
             <h1>counter: {counter1} </h1>
        <div className="flex display gap-10">
            <button onClick={handleeAdd}>+1</button>
            <button onClick={handlesustract}>-1</button>
            <button onClick={handlereset}>Reset</button>
        </div>


    </div>
  )
 
}

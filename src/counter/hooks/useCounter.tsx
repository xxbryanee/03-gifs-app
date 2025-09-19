import { useState } from "react"

export const useCountersuper = (intial: number= 10) => {
     const [counter1, setCounter] = useState(intial)

    const handleeAdd = () =>{
        setCounter(counter1+1)
    }

    const handlesustract = () =>{
        setCounter((prevState) => prevState -1)
    }

    const handlereset = () =>{
        setCounter(intial)
    }
  return {
    // Values
    counter1,


    // Methods  /  Actions
    handleeAdd,
    handlereset,
    handlesustract,
  }
}


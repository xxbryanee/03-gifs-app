import { useEffect,useState, type KeyboardEvent } from "react"

interface Props {
    placeholder?: string
    onQuery: (jijij:string) => void
}

export const SearchBar = ({placeholder = 'buscar', onQuery}:Props) => {
//usestate///////////////////////////////////////////////
  const [data, setquery] = useState('')                //
//useEffect//////////////////////////////////////////////
useEffect(() =>{                                       //
   const timeoutId = setTimeout(() => {                //
        onQuery(data)                                  //
    }, 700);                                           //                                    //                                 
    return () =>{                                      //
    clearTimeout(timeoutId)                            //
    }                                                  //
},[data, onQuery])                                     //
/////se crea nueva variable//////////////////////////////
  const btnbusqueda = () =>{                           //
    onQuery(data)                                      //
   // setquery('')                                     //
  }                                                    //
////se crea nueva variable ////////////////////////////////////////////                            
  const btnbusqueda2 = (event:KeyboardEvent<HTMLInputElement>) =>{   //
    if (event.key === 'Enter') {                                     //
        btnbusqueda()                                                //
    }                                                                //
  }                                                                  //
  /////////////////////////////////////////////////////////////////////
    return (
    <div className="flex justify-center mb-16">
            
            <div className="flex w-full max-w-2xl shadow-lg rounded-lg overflow-hidden">
                <input 
                    type="text" 
                    placeholder={placeholder} 
                    className="flex-grow px-6 py-4 focus:outline-none
                    focus:ring-2 focus:ring-indigo-500"
                    value={data}
                    onChange={(event) => setquery(event.target.value)}
                    onKeyDown={btnbusqueda2}
                />
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 
                py-4 font-semibold transition-colors duration-200"
                onClick={btnbusqueda}>
                    Buscar
                </button>
            </div>
    </div>
  )
}

 
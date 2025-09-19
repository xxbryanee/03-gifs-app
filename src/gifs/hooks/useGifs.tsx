  
  import { useState,useRef } from "react"
  import { getGifsByquery } from "../actions/get-gifs-by-query-actions"
  import type { Gif } from "../interfaces/gif.interface"
  

//////////////////////////////////////////////////////////////////////////////// 
//const gifsCache: Record<string, Gif[]> = {}                                 //
 export const useGifs = () => {                                               //
////////////////////////////////////////////////////////////////////////////////
  const [gifs , setgifs] = useState<Gif[]>([])                                //
  const [previusTerms, setPreviousTerms] = useState<string[]>([])             //
////////////////////////useRef: Mantener entre el re-renders - espacio en memoria
   const ref = useRef<Record<string, Gif[]>>({})                              //
///////////////////////////////////////////////////////////////////////////////
  const click = async(termino: string) =>{  
    if(ref.current[termino]){
        setgifs(ref.current[termino])
        return
    }
    const marinagold = await getGifsByquery(termino)                         //
    setgifs(marinagold)                                                      //
  }                                                                          //
///////////////////////////////////////////////////////////////////////////////
  const busqueda = async (lol: string = '') =>{   
//2.- Convertir el query a minúsculas y eliminar espacios
//  en blanco    
    lol = lol.trim().toLocaleLowerCase()
//1.- Validar que el query ** no esté vacío**
  if(lol.length === 0)  return   
  //3.- Evitar búsquedas duplicadas verificando si el término ya
//  existe en previousTerms ( si existe, no hacer nada )
  if(previusTerms.includes(lol)) return
//4.- Actualizar previousTerms agregando el nuevo término al
//  inicio y limitando a 8 elementos máximo, es decir 
// no puede ser un arreglo de más de 8.
setPreviousTerms([lol, ...previusTerms].splice(0,8))
const gifs = await getGifsByquery(lol)
setgifs(gifs)
ref.current [lol] = gifs
console.log(ref)
  }
  return {
    //properties
     gifs,

    //methods
    busqueda,
    previusTerms,
    click,
  }
}
  
   
  
  
 
import { PreviousSearches } from "./gifs/components/PreviousSearches"

import { CustomHeader } from "./shared/componentes/CustomHeader"
import { SearchBar } from "./shared/componentes/SearchBar"

import { GifList } from "./gifs/components/GifList"

import { useGifs } from "./gifs/hooks/useGifs"

export const GifsApp = () => {

    const { busqueda, previusTerms,click, gifs} = useGifs()
/////////////////////////////////////////////////////////////////////////////
  return (
    <>
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
  {/*} <!-- Contenedor principal --> */}
      <div className="container mx-auto px-4 py-8">

            {/*header*/}
            <CustomHeader 
            title="Buscador de Gifs"
            description="Descubre y comparte el gif perfecto"/>

  {/*} <!-- Buscador --> 
            {
            false && (
              <SearchBar
            placeholder="Busca lo que quieras"
            busqueda1= {busqueda} />
            )}
            */}
            <SearchBar
            placeholder="Busca lo que quieras"
            onQuery= {busqueda} />
    </div>

  {/*} <!-- Búsquedas previas --> */}
            <PreviousSearches
            searches={previusTerms}
            dirclik={click}
            />
    </div>
    
    {/*gifs*/}
    
    <GifList
      gifsis = {gifs}
    />
    
    </>
  )

}
 
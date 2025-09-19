interface Props{
    searches:string[]
    dirclik: (term:string) => void
}

export  const PreviousSearches = ({searches,dirclik}:Props) => {
  return (
     <section className="mb-12">
            <h2 className="text-3xl font-bold text-center text-indigo-800 mb-6">Búsquedas previas</h2>
            <ul className="flex flex-wrap justify-center gap-3">

               {
                searches.map((term) =>(
                     <li className="bg-white px-4 py-2 rounded-full shadow-md text-indigo-700
                    hover:bg-indigo-100 cursor-pointer transition-colors duration-200"
                      key={term}
                      onClick={() => dirclik(term)}
                      >{term}
                      </li>
               
                ))}
            </ul>
    </section>
  )
}



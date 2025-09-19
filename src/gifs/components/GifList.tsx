import type { Gif } from "../interfaces/gif.interface"
interface Props{
    gifsis: Gif[]
}

export const GifList = ({gifsis}:Props) => {
  return (
    <div>
      {
        gifsis.map((g) => (
          <div key={g.id} className="max-w-sm rounded overflow-hidden shadow-lg m-4 inline-block">
            <img className="w-full" src={g.url} alt={g.title} />
            <h3 className="font-bold">{g.title}</h3>
            <p className="mt-4 text-gray-600">
              {g.width} x {g.height} (1.5mb)
            </p>
          </div>
        ))
      }
    </div>
  )
}

 
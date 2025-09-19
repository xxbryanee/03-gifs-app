
import type { GiphyResponse } from '../interfaces/giphy.response'
import type { Gif } from '../interfaces/gif.interface'
import { giphyapi } from '../api/giphy.api'

export const getGifsByquery = async (amor:string) : Promise<Gif[]> =>{

    const response = await giphyapi<GiphyResponse>(
        '/search',
    {
        params: {
            q:amor,
            limit:10,
        //lang: 'es', se mando a giphy.api
        //api_key: import.meta.env.VITE_GIPHY_API_KEY se mando giphy.api
       // api_key: 'dsADlOWQhvwH75IwKAxqaSENNpjDKB0T' se mando a .env
    }
})
    return response.data.data.map((mio) =>({ //se llama a la data del api.
        id:mio.id,
        title: mio.title,
        url: mio.images.original.url,
        width: Number  (mio.images.original.width),
        height: Number  (mio.images.original.height)
    }))
}
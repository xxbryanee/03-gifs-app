
interface Props {
    title : string
    description?:string
}

 export const CustomHeader = ({title, description}: Props) => {
  return (
   
        <div className="text-center mt-10 mb-16">
            <h1 className="font-bold text-5xl text-indigo-800 mb-4">{title}</h1>
            {
                <p className="text-xl text-indigo-600">{description}</p>
            }
            
        </div>
  )
}
 

 


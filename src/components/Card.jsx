import Button from './button.jsx';
const Card = ({children, title="cards title here", image}) => {
  return (
    <div className="shadow rounded-lg border border-gray-100 h-[440px]">
        {
            image ?
            <img src={image} alt="" className="w-full h-1/2 object-cover" />: 
            <div className="w-full h-1/2 bg-gray-200 flex items-center justify-center"> 
                <p className="text-gray-500 font-medium">Select Image</p>
            </div>
        }
        <div className="py-2 px-4 space-y-3">
         <h1 className="font-medium text-2xl">{title}</h1>
         <p>{children}</p>
        <Button type="primary">Register Now</Button> 
        </div>
    </div>
  )
}

export default Card

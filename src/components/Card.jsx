

function Card({title, value, icon, children, className=''}) {
  return (
    <div className={` text-white p-4 rounded-2xl shadow-sm flex ${className} `}>
      <div className="flex-1  flex flex-col gap-4">
        <h2 className="text-md font-semibold    "> {title}</h2>
        <p className="text-5xl  font-semibold">{value}</p>
      </div>
      {icon && <div className="h-8 w-8">
 
        {icon}
      </div>} 
    </div>
  )
}

export default Card

export default function ShopCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col">
      <div className="bg-gray-50 p-6 flex items-center justify-center h-60 group overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500 mb-2">
          {product.category}
        </span>
        <h3 className="text-gray-800 font-semibold text-sm leading-snug mb-3 line-clamp-2">
          {product.title}
        </h3>
        <p className="text-gray-500 text-xs mb-4 line-clamp-2">{product.description}</p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">${product.price}</span>
          <div className="flex items-center gap-1 text-sm text-amber-500">
            <span>&#9733;</span>
            <span className="text-gray-600">{product.rating.rate} ({product.rating.count})</span>
          </div>
        </div>
      </div>
    </div>
  )
}


export const HOCardComponent=(Component)=>{
  return(props)=>{
    return(
      <div>
      <h1>High Order componet</h1>
      <Component {...props}/>
      </div>
    )
  }
}

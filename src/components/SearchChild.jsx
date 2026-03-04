import { useMemo, useTransition } from 'react'

function SearchChild({ data }) {
  "use no memo";
  console.log('SearchChild rendered');
  const [isPending, startTransition] = useTransition()
  const searchTerm="";
  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [data, searchTerm])

  return (
    <div className="max-w-7xl mx-auto">
      {isPending && (
        <div className="text-center text-gray-500 mb-4">Filtering...</div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredData.map((product, index) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col opacity-0 animate-[fadeInUp_0.5s_ease_forwards]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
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
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900">${product.price}</span>
                <div className="flex items-center gap-1 text-sm text-amber-500">
                  <span>&#9733;</span>
                  <span className="text-gray-600">{product.rating.rate} ({product.rating.count})</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredData.length === 0 && (
        <p className="text-center text-gray-500 mt-10">No products found.</p>
      )}
    </div>
  )
}

export default SearchChild

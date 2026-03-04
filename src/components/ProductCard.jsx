import { useMemo, useState } from 'react'
import Card from './Card'
import { useFilter } from '../hooks/useFilter';
import { useSearchWorker } from '../hooks/useSearchWorker';

function ProductCard({ products }) {
//   const [searchTerm, setSearchTerm] = useState('')
// const filterProducts=useMemo(()=>{
// return products.filter((item)=>{
//     return item.title.toLowerCase().includes(searchTerm.toLocaleLowerCase());
//   })
// },[searchTerm,products]);

//const {searchTerm,setSearchTerm,filterData}=useFilter(products);
const {searchTerm,setSearchTerm,filterData}=useSearchWorker(products);
  return (
    <>
      <div className="max-w-xl mx-auto mb-8">
        <div className="relative flex items-center bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 px-5 py-3">
          <svg
            className="w-5 h-5 text-gray-400 mr-3 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 text-base"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="ml-2 text-gray-400 hover:text-gray-600 transition-colors shrink-0"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filterData.map((product, index) => (
          <Card key={product.id} product={product} index={index} />
        ))}
      </div>
    </>
  )
}

export default ProductCard

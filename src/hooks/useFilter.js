import { useMemo } from "react"
import { useState } from "react"

export const useFilter=(products)=>{
    const [searchTerm,setSearchTerm]=useState('');

const filterData=useMemo(()=>{
    return products.filter((item)=>{
        return item.title.toLowerCase().includes(searchTerm.toLowerCase());
    })
},[products,searchTerm]);

return {searchTerm,setSearchTerm,filterData};

}
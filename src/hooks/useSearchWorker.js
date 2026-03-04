import { useState,useRef,useEffect,useTransition } from "react"


export const useSearchWorker=(data)=>{
    const [searchTerm,setSearchTerm]=useState("");
    const [filterData,setFilterData]=useState(data);
    const [isPending,startTransition]=useTransition();
    const workerRef=useRef(null);

    useEffect(()=>{
        workerRef.current=new Worker(new URL("../searchWorker.js", import.meta.url));
        workerRef.current.onmessage=(e)=>{
            startTransition(()=>{
                setFilterData(e.data);
            });
        }
        return()=>{
            workerRef.current.terminate();
        }
    },[]);

    useEffect(()=>{
        workerRef.current.postMessage({data,searchTerm});
    },[data,searchTerm]);

    return {searchTerm,setSearchTerm,filterData,isPending};
}

onmessage=(e)=>{
    const {data,searchTerm}=e.data;
    const filterData=data.filter((item)=>{
        return item.title.toLowerCase().includes(searchTerm.toLocaleLowerCase());
    });
    postMessage(filterData);
}
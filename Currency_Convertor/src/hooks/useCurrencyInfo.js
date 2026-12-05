//Custom hooks created
import { useEffect,useState } from "react";

function useCurrencyInfo(currency){
    const [data,setData]=useState({})
    useEffect(()=>{
        
        fetch(`https://cdn.jsdelivr.net/gh/irfanokr/currency-api@main/v1/currencies/${currency.toLowerCase()}.json`)
        .then( (res)=> res.json() )
        .then( (res)=> setData(res[currency]))
        

    },[currency])
    console.log(data);
    return data
}
export default useCurrencyInfo;
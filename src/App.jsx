
import React,{useState,useEffect} from "react";
import CryptoRow from "./CryptoRow"

function App(){
  const [data,setData]=useState([]);

  useEffect(()=>{
    async function fetchData() {
  try {
    const res=await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10");
    const result=await res.json();
     setData(result);
    console.log(result);
    
  } catch (error) {
    console.log(error);
  }
}

fetchData();
  },[]);

  return(
       <div>
         <h1 style={{ textAlign: "center" }}>Crypto Prices</h1>
         <table border={2} style={{marginLeft:"450px"}}>
          <thead>
              <tr style={{ background: "#f0f0f0" }}>
                <th>Image</th>
                <th>Name</th>
                <th>Symbol</th>
                <th>Current Price</th>
                <th>Market Cap</th>
                <th>24h change</th>
              </tr>
         
          </thead>

          <tbody>
            {data.map((coin)=>(
              <CryptoRow key={coin.id} coin={coin} />
            ))}
          </tbody>
         </table>
       </div>
  )
}

export default App;
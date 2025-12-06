import React from "react";

function CryptoRow({coin}){
    return(
      <tr>

        <td>
            <img src={coin.image} alt={coin.name} width={50} />
        </td>
        <td>{coin.name}</td>
        <td>{coin.symbol.toUpperCase()}</td>
        <td>{coin.current_price}</td>
        <td>{coin.market_cap}</td>
          <td style={{ color: coin.price_change_percentage_24h > 0 ? "green" : "red" }}>
        {coin.price_change_percentage_24h.toFixed(2)}%
      </td>
      </tr>
    )
}
export default CryptoRow;
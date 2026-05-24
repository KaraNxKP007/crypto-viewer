export default function Cardshow({ value }) {
    return (
        <>
            <div className="coin-card">

                <img
                    src={value.image}
                    alt={value.name}
                    className="coin-image"
                />

                <h2>{value.name}</h2>

                <p>
                    Symbol:
                    <span> {value.symbol.toUpperCase()}</span>
                </p>

                <p>
                    Current Price:
                    <span> ${value.current_price}</span>
                </p>

                <p>
                    Market Rank:
                    <span> #{value.market_cap_rank}</span>
                </p>

            </div>
        </>
    )
}
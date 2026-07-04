import { FaStar } from "react-icons/fa"

function SaleBanner() {
    const message = (
        <>
            <span>SUMMER SALE - 20% OFF WHEN YOU BUY 3 OR MORE CANDLES</span>
            <FaStar />
            <span>FREE SHIPPING OVER $100</span>
            <FaStar />
        </>
    )

    return (
        <div className="sale-banner">
            <div className="sale-banner-track">
                {message}
                {message}
                {message}
                {message}
            </div>
        </div>
    )
}

export default SaleBanner
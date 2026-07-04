interface RatingStarsProps {
    rating: number
}

// Rounds product rating to nearest whole number and displays
// corresponding number of rating stars
function RatingStars({rating}: RatingStarsProps) {
    const roundedRating = Math.round(rating)

    return (
        <span>
            {'⭐'.repeat(roundedRating)}
        </span>
    )
}

export default RatingStars
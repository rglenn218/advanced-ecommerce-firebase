import { useState } from 'react'
import { Button } from 'react-bootstrap'

const testimonials = [
    {
        quote: 'Smells like the beachside mansion on my vision board.',
        name: 'Mara P.',
    },
    {
        quote: 'Golden Hour made my apartment feel steps away from the beach!',
        name: 'Jules R.',
    },
    {
        quote: 'The crackling wood wick is such a mood setter.',
        name: 'Cass M.',
    },
    {
        quote: `As a lifelong surfer, I can't tell what I like more: the scents or the names!`,
        name: 'Dean K.',
    },
    {
        quote: 'Waiting for them to add a monthly subscription so I can auto re-up on Dawn Patrol...',
        name: 'Nina S.',
    },
    {
        quote: `Brought some over to my boyfriend's place, now it feels like a home.`,
        name: 'Elle T.',
    },
]

function TestimonialSlider() {
    const [currentIndex, setCurrentIndex] = useState(0)

    const getIndex = (offset: number) =>
        (currentIndex + offset + testimonials.length) % testimonials.length

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        )
    }

    const handleNext = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        )
    }

    const renderCard = (
        offset: number,
        className: string
    ) => {
        const testimonial = testimonials[getIndex(offset)]

        return (
            <div 
                key={`${className}-${getIndex(offset)}`}
                className={`testimonial-card ${className}`}
            >
                <img
                        src="/images/thumbtack.png"
                        alt=""
                        className="testimonial-thumbtack"
                />
                    <div className='testimonial-card-inner'>

                        <p className="testimonial-quote">
                            {testimonial.quote}
                        </p>

                        <p className="testimonial-name">
                            — {testimonial.name}
                        </p>
                    </div>
            </div>
        )
    }

    return (
        <div className="testimonial-slider">
            <Button
                className="testimonial-arrow testimonial-arrow-left"
                onClick={handlePrevious}
                aria-label="Previous testimonial"
            >
                ‹
            </Button>

            <div className="testimonial-window">
                {renderCard(-1, 'testimonial-card-side testimonial-left')}
                {renderCard(0, 'testimonial-card-center')}
                {renderCard(1, 'testimonial-card-side testimonial-right')}
            </div>

            <Button
                className="testimonial-arrow testimonial-arrow-right"
                onClick={handleNext}
                aria-label="Next testimonial"
            >
                ›
            </Button>
        </div>
    )
}

export default TestimonialSlider
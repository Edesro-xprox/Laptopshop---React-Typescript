type RatingStarsProps = {
    rating: number;
    onRate?: (rating: number) => void;
    disabled?: boolean;
}

function RatingStars({ rating, onRate, disabled = false }: RatingStarsProps) {
    const roundedRating = Math.max(0, Math.min(5, Math.round(rating || 0)));

    return (
        <div
            className={`rating-stars${onRate ? ' rating-stars-interactive' : ''}`}
            role={onRate ? 'group' : 'img'}
            aria-label={`Valoración: ${roundedRating} de 5 estrellas`}
        >
            {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;
                const star = (
                    <span aria-hidden="true">
                        {value <= roundedRating ? '★' : '☆'}
                    </span>
                );

                return onRate ? (
                    <button
                        key={value}
                        type="button"
                        aria-label={`Valorar con ${value} de 5 estrellas`}
                        aria-pressed={value === roundedRating}
                        disabled={disabled}
                        onClick={() => onRate(value)}
                    >
                        {star}
                    </button>
                ) : (
                    <span key={value}>{star}</span>
                );
            })}
        </div>
    );
}

export default RatingStars;

import React from "react";
import StarRating from "./common/components/StarRating/StarRating";

export function MyStarRating() {
    const [rating, setRating] = React.useState(0);
    return (
        <>
            <StarRating maxRating={5} defaultRating={4} onSetRating={setRating} />
            <p>This movie is rated {rating} stars</p>
        </>
    );
}

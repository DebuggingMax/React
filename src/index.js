import React from "react";
import ReactDOM from "react-dom/client";
// import "./index.css";
// import App from "./components/use-popcorn/App.js";
import StarRating from "./common/components/StarRating/StarRating";


function MyStarRating() {
  const [rating, setRating] = React.useState(0);
  return (
    <>
      <StarRating maxRating={5} defaultRating={4} onSetRating={setRating} />
      <p>This movie is rated {rating} stars</p>
    </>
  );
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/*<App />*/}
    {
      <>
        
      </>
    }
  </React.StrictMode>
);

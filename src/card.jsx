import { useState } from "react";

export default function Card(props) {

  // let purchased=false

  const [purchased,setPurchased]=useState(false)


  function Buy(){
    console.log(props.name,"purchased with discont,")
    setPurchased(true)
    console.log(purchased)
  }
  return (
    <div id="card">
      <img src={props.image} alt={props.name} />

      <h1>{props.name}</h1>
      <p>₹{props.price}</p>
      <p>⭐ {props.rating}</p>
      <p>{purchased ? "Already purchased": " Get it now!!"}</p>

      <button onClick={(event)=>{Buy()}}>Buy</button>
    </div>
  );
}

Card.defaultProps = {
  name: "Dress",
  image: "loading...",
  price: "999",
  rating: 4,
};

import React from "react";
import image1 from "./assets/shirt.webp";
import image2 from "./assets/t-shirt.webp";
import image3 from "./assets/pant.webp";
import Card from "./Card";

function Cards() {
  const cardss = [
    { name: "Shirt", image: image1, price: 799, rating: 5 },
    { name: "T-Shirt", image: image2, price: 499, rating: 5 },
    { name: "Pants", image: image3, price: 999, rating: 5 },
    { name:"hoodis",},
    {}
  ];
   cardss.sort((x,y)=>x.price-y.price)
   const file=cardss.filter((x)=>x.price<900)
  return (
    <>
      {file.map((x, i) => (
        <Card
          key={i}
          name={x.name}
          image={x.image}
          price={x.price}
          rating={x.rating}
        />
      ))}
    </>
  );
}

export default Cards;

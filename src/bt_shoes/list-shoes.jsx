import { useState } from "react";
import ShoesItem from "./shoes-item";

export default function ListShoes(props) {
  console.log(props.data);
  const { data } = props;

  const renderListShoes = () => {
    return props.data.map((shoesItem) => {
      return <ShoesItem shoesItem={shoesItem} key={shoesItem.id} />;
    });
  };

  return (
    <div>
      <section id="list__shoes" className="mx-auto grid md:grid-cols-3 gap-2 ">
        {renderListShoes()}
      </section>
    </div>
  );
}

import React from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface ChildrenCompProps {
  product: Product;
}

const Children_Comp: React.FC<ChildrenCompProps> = ({ product }) => {
  return (
    <div>
      <h3><b>Du lieu trong component con</b></h3>
      <p>Id: {product.id}</p>
      <p>Product name: {product.name}</p>
      <p>Price: {product.price.toLocaleString()} đ</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
};

export default Children_Comp;

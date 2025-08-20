import { Component } from "react";
import ChildrenComp from "./ChildrenComp";

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface ParentState {
  product: Product;
}

class Parent_Comp extends Component<Record<string, never>, ParentState> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: "Buoi ba roi",
        price: 12000,
        quantity: 6,
      },
    };
  }

  render() {
    return (
      <div>
        <ChildrenComp product={this.state.product} />
      </div>
    );
  }
}

export default Parent_Comp;

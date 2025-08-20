import { Component } from "react";
import Children_Comp from "./Children_Comp";

interface ParentState {
  fullName: string;
}

class Parent_Comp extends Component<Record<string, never>, ParentState> {
  constructor(props: Record<string, never>) {
    super(props);
    this.state = {
      fullName: "Nguyen Van Nam",
    };
  }

  render() {
    return (
      <div>
        <p>
          <b>Ho va ten ben component cha:</b> {this.state.fullName}
        </p>
        <Children_Comp fullName={this.state.fullName} />
      </div>
    );
  }
}

export default Parent_Comp;

import React from "react";

interface ChildrenCompProps {
  fullName: string;
}

const Children_Comp: React.FC<ChildrenCompProps> = ({ fullName }) => {
  return (
    <div>
      <p>
        <b>Ho va ten ben component con: </b> {fullName}
      </p>
    </div>
  );
};

export default Children_Comp;

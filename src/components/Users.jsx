import React from "react";

const Users = ({person}) => {
  console.log(person);
  return (
    <div>
      <h1>hello duniya</h1>
      <p>{person.name}</p>
      <p>{person.age}</p>
      <p>{person.dept}</p>
      <p>{person.isRegular ? "Regular" : "Irregular"}</p>
    </div>
  );
};

export default Users;

// rsc

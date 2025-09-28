import React from "react";
import { useParams } from "react-router-dom";

const Contact = () => {
  const param = useParams();
  console.log(param.id);
  return (
    <div>
      <h1>This is contact page,{param.id}</h1>
    </div>
  );
};

export default Contact;

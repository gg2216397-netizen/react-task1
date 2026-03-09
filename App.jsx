import React from "react";
import Layout from "./Layout.jsx";
import Button from "./Button.jsx";
import UserCard from "./UserCard.jsx";

function App() {

  function handleClick() {
    alert("Button Clicked!");
  }

  return (
    <Layout>
      <UserCard name="John" age={25} />

      <Button 
        label="Click Me" 
        onClick={handleClick}
      />
    </Layout>
  );
}

export default App;
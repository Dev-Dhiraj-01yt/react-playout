import { useEffect } from 'react';
import axios from 'axios';
import { RiHeartFill } from "@remixicon/react";

function App() {
  useEffect(() => {
    console.log("Axios version installed:", axios.version);
  }, []);

  return (
    <>
    <h1>hai i am coding knock</h1>
     <RiHeartFill
      size={36} // set custom `width` and `height`
      color="red" // set `fill` color
      className="my-icon" // add custom class name
    /> 
    </>
  );
}

export default App;

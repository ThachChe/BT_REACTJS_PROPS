import { useState } from "react";
import Shoes from "./bt_shoes/index";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Shoes />
    </div>
  );
}

export default App;

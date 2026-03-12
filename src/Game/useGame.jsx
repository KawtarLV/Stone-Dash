import { useState } from "react";

export const useGame = () => {
  const [position, setPosition] = useState(0); 

  return { position, setPosition };
};


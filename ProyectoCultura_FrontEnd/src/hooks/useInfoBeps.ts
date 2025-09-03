import React, { useState } from "react";

export const useInfoBeps = () => {
  const [activeitem, setActiveItem] = useState<string>("1");
  
  return { activeitem, setActiveItem };
};

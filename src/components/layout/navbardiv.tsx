import React, { useState, useEffect } from "react";


export const Header = () => {
  const [isDark, setIsDark] = useState(true);
  const [isG, setIsG] = useState(true)

    useEffect(() => {
    const theme = isDark ? "dark" : "light"
    const size = isG ? "grande" : "pequeno"
       
    document.body.setAttribute('data-size', size)
    document.body.setAttribute('data-theme', theme)
  }, [isDark, isG])

 
  return (
    <header className="navbar" data-theme={isDark ? "dark" : "light"}>
      <div className="sep2">
        <a className="buttons1" onClick={() => setIsDark(!isDark)}></a>
        <a className="buttons2" onClick={() => setIsG(!isG)}></a>
        <a className="buttons3"></a>
        <a className="buttons4"></a>
      </div>
    </header>
  );
};
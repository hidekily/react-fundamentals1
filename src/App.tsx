// import dos styles
import "./components/UI/styles/root.css"
import "./components/UI/styles/footer.css"
import "./components/UI/styles/header.css"
import "./components/UI/styles/data.css"
import "./components/UI/styles/main.css"


// import dos layouts
import { Header } from './components/layout/navbardiv';
import { Maincont } from "./components/layout/main";
import { DataCont } from "./components/layout/data"

//React imports 
import { useState, useEffect, useRef, use } from "react";

export function App() {
  useEffect( () => {
    document.title = "karina"
  })

  return (
    <>
      <Header/>
      <Maincont/>
      <DataCont/>
    </>
  );
}

export default App; 
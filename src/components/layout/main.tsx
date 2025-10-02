import React, { useState, useEffect, useRef } from "react";
import data from "data.json"

export const Maincont = () =>{

    // functions
    const [currentIndex, setIndex] = useState(0)

    const images = data.images

    useEffect(() =>{
        const interval =setInterval(() =>{
            setIndex((prev) => (prev +1) % images.length)
        }, 5000)

        return () => clearInterval(interval)
    }, [images.length])

    const plus = () => {
        setIndex((prev) => (prev+1) % images.length)
    }

    const minus = () =>{
        setIndex((prev) => (prev - 1 + images.length) % images.length)
    }


    const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
        
    // Posição relativa (0 a 1)
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
        
    // Calcular rotação
    const rotateY = (x - 0.5) * 30; // -15 a 15 graus
    const rotateX = (0.5 - y) * 30;
        
    e.currentTarget.style.transform = 
    `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
};

    const handleMouseLeave = (e) => {
      e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg)';
};
    return(
        <>
            <div className="maincont">
                <div className="sep1">
                    <p className="txtHover" data-size={"grande"}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus explicabo saepe voluptates animi itaque repellendus delectus soluta esse inventore aliquid? Quaerat dicta dolorum quasi harum voluptates veniam a, amet perferendis?</p>
                </div>
                <div className="sep2">
                    <a className="karinaimg"></a>
                </div>
            </div>

            <div className="secondmain">
                <div className="carrossel-cnt-button">
                    <div className="carrossel-button" onClick={() => minus()} id="btn1"></div>
                </div>
                <img className="carrossel" src={images[currentIndex]} onMouseLeave={handleMouseLeave} onMouseMove={handleMouseMove} data-size={"pequeno"}></img>
                <div className="carrossel-cnt-button">
                    <div className="carrossel-button" onClick={() => plus()} id="btn2"></div>
               </div>
            </div>
        </>
    );
}
import React from 'react'
import SVG from './Svg.jsx'

const Button = ({ text, onClick, cstmCssOfBtn, svg, cstmCssOfSvg }) => {
    const btnClicked = ()=> {
        alert("Button clicked! \ntext:", text || "No text provided yet!" )        
    }
  return (
    <button 
    className={ "flex justify-evenly items-center px-10 py-2 rounded-full transition-all duration-300" + (cstmCssOfBtn || "border-2 border-dashed border-blue-500 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20")}
    onClick={onClick || btnClicked }
    >
    {text || "Click me"}
    {svg && <span><SVG cstmCss={"inline-block" + cstmCssOfSvg} svg={svg}/></span>}
    
    </button>
  )
}

export default Button
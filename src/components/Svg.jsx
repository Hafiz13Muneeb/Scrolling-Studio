import React from 'react'

const Svg = ({ svg, cstmCss }) => {
  return (
    <span className={cstmCss}>{svg}</span>
  )
}

export default Svg
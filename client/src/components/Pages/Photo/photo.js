import React from 'react'

export default function Photo({ source, id, alt }) {
  return (
    <div>
      <img id={id} src={source} alt={alt} />


    </div>

  )
}
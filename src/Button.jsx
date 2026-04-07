import React from 'react'

export default function Button(props) {
  return (
    <div className='flex-1' >
    <button className='bg-blue-500 rounded-xl text-white p-2 m-2'>{props.value}</button>

    </div>

  )
}

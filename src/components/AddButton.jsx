import React from 'react'

const AddButton = ({onClick}) => {

  return (
    <div className='flex justify-center mb-6'>
      <button 
      className='bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg'
      onClick = {onClick}
      >
      Add Your Task
      </button>
    </div>
  )
}

export default AddButton
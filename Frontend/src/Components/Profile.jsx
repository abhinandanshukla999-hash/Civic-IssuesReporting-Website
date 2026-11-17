import React from 'react'

function Profile(props) {
  return (
    <div className='color-red' >
      <p style={{backgroundColor :'green'}}>Hello {props.name}</p>
    </div>
  )
}

export default Profile
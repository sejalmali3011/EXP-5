import React from 'react'

const MyCart = (props) => {
  return (
    <div>
      <div className="second-div">
        <h5>My Cart ({props.key})</h5>
        <hr></hr>
      </div>
    </div>
  )
}

export default MyCart

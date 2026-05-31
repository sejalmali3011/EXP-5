import React from 'react'

function CardItem(props) {
  return (
    <div>
      <div className="third-div">
            <div className="one">
                <img src={props.image} alt="" />
            </div>
            <div className="two">
                <h3>{props.name}</h3>
                <h5>{props.description}</h5>
                <h6>Color : {props.color} | Size : {props.size}</h6>
                <h4>${props.price}</h4>
            </div>
      </div>
      <hr></hr>
    </div>
  )
}

export default CardItem

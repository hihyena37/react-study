import React from 'react'

const Stay = ({cards}) => {
    console.log(cards)
  return (
    <>
      {
        cards.map((card)=>(
            <div className='box' key={card.id}>
                <a href="#">
                    <img src={card.img} alt={card.title} />
                </a>
            </div>
        ))
      }
    </>
  )
}

export default Stay

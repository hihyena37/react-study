import React from 'react'

const Product = () => {
  return (
    <section id='product'>
      <div className="product_i">
        <h2>Products</h2>
        <div className="allbox">
            <Box />
            <Box />
        </div>
      </div>
    </section>
  )
}

const Box = () => {
    return(
        <div className="box">
            <div className="imgbox"></div>
            <div className="text">
                <h3>Title</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus unde, illum animi ut quam itaque corrupti dolorum ratione architecto nam officia velit totam, mollitia voluptas explicabo in quibusdam quae reiciendis.</p>
            </div>
        </div>
    );
}

export default Product

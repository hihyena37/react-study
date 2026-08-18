const Products = () => {
  return (
    <section id="products">
      <div className="products_i">
        <h2>Products</h2>
        <div className="allbox">
            <Box />
            <Box />
        </div>
      </div>
    </section>
  );
};

const Box = () => {
    return (
        <div className="box">
            <div className="imgbox">
                <img src="./img/d2.jpg" alt="d2" />
            </div>

            <div className="text">
                <h3>Title</h3>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempore consequuntur laudantium recusandae distinctio fugit debitis iure aperiam quod sapiente repellat. Natus, soluta. Necessitatibus rem, harum vel deserunt ducimus minus quod.
                </p>
            </div>
        </div>
    );
}

export default Products;

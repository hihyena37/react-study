const List = ({menus,onSelectMenu}) => {
    console.log(menus)
  return (
    <>
      {
        menus.map((menu)=>(
            <div className='item' key={menu.id} onClick={()=>onSelectMenu(menu.id)}>
                <div className="img">
                    <img src={menu.img} alt={menu.name} />
                </div>

                <div className="itemText">
                    <h3>{menu.name}</h3>
                    <p>{menu.price}</p>
                    <span>{menu.text}</span>
                </div>
            </div>
        ))
      }
    </>
  )
}

export default List

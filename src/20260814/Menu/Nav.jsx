const Nav = ({categories,onSelectCategory }) => {
    
    return (
    <>
     <ul>
     {
        categories.map((menu, idx)=>(
            <li key={idx} onClick={() => onSelectCategory(menu)}>{menu}</li>
        ))
     }   
     </ul> 
    </>
  )
}

export default Nav

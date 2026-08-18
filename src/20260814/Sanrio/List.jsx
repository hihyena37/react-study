const List = ({ chars, onSelect }) => {
  return (
    <>
      {chars.map((char) => (
        <div
          className="charCard"
          key={char.id}
          onClick={() => onSelect(char.id)}
        >
          <div className="charImg">
            <img
              className="normalImg"
              src={char.img}
              alt={char.name}
            />
            <img
              className="hoverImg"
              src={char.hoverImg}
              alt={`${char.name} 호버`}
            />
          </div>

          <div className="charText">
            <h3>{char.name}</h3>
            <p>{char.tag}</p>
            <span>{char.text}</span>
          </div>
        </div>
      ))}
    </>
  );
};

export default List;

const Nav = ({ cates, selectedCate, onSelect }) => {
  return (
    <ul>
      {cates.map((cate) => (
        <li
          className={selectedCate === cate ? "active" : ""}
          key={cate}
          onClick={() => onSelect(cate)}
        >
          {cate}
        </li>
      ))}
    </ul>
  );
};

export default Nav;

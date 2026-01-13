const Navbar = ({ logoText, menu1, menu2, menu3 }) => {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#333', color: '#fff' }}>
      <h2>{logoText}</h2>
     <ul style={{ display: 'flex', listStyle: 'none', gap: '15px' }}>
        <li>{menu1}</li>
        <li>{menu2}</li>
        <li>{menu3}</li>
      </ul>
    </nav>
  );
};

export default Navbar;
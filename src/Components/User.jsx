const User = ({ name, email, role }) => {
  return (
    <div style={{ background: '#f4f4f4', padding: '10px', margin: '5px', borderRadius: '5px' }}>
      <h4>👤 {name}</h4>
      <p>Email: {email}</p>
      <p><strong>Role:</strong> {role}</p>
    </div>
  );
};

export default User;
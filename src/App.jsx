import Navbar from './Components/Navbar';
import Card from './Components/Card';
import User from './Components/User';

function App() {
  return (
    <div>
      <Navbar logoText="MyBrand" menu1="Home" menu2="About" menu3="Contact" />

      <section style={{ display: 'flex', flexWrap: 'wrap', padding: '20px' }}>
        <Card title="React Basics" description="Learn about components." buttonText="View More" />
        <Card title="Advanced Props" description="Mastering data flow." buttonText="Read Guide" />
        <Card title="Vite Setup" description="Speed up development." buttonText="Get Started" />
      </section>

      <section style={{ padding: '20px' }}>
        <h2>User List</h2>
        <User name="Manzi" email="manzi@example.com" role="Admin" />
        <User name="Jane Doe" email="jane@example.com" role="Developer" />
        <User name="Alex Smith" email="alex@example.com" role="Designer" />
      </section>
    </div>
  );
}

export default App;
import { useNavigate } from 'react-router-dom';
import './home.css';

function Home() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/game'); 
      };

  return (
    <>
    <div className='container1'>
      
    <button onClick={handleClick}>START</button>

    </div>

    
      
 
    </>
  );
}

export default Home;

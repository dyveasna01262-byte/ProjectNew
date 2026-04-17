import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ប្រើតែ useNavigate បានហើយ
import 'bootstrap/dist/css/bootstrap.min.css';

function Index() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLoginClick = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login'); 
    }, 2000);
  };

  return (
    <div>
      <div className='content d-flex align-items-center justify-content-between p-5'> 
        <div className='left'>
          <h2 id='txt' className="text-secondary">Welcome TO</h2>
          <h1 className="display-4 fw-bold">Online Food <br />Ordering <br /> System Of Restaurant</h1>
          <p className="text-muted w-75">Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis iste quae sit accusantium optio nulla amet voluptates perspiciatis eaque quidem!</p>
          
          <div id='btn' >
            
            <button 
              type="button" 
              className="btn btn-outline-success btn-lg w-50 shadow-sm" 
              disabled={isLoading}
              onClick={handleLoginClick}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Loading...
                </>
              ) : (
                'Login'
              )}
            </button>
          </div>
        </div>

        <div className='right'>
          <img 
            src="https://i.pinimg.com/736x/45/f0/54/45f0548724a3b32088c8d7af9771db62.jpg" 
            className='rounded-circle ' 
            width='500px' 
            alt="Food" 
          />
        </div>
      </div>
    </div>
  );
}

export default Index;
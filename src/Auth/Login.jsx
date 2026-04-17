import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

  
        if (email === 'admin@gmail.com' && password === '123') {
            Swal.fire({
                title: "Login Successful!",
                text: "Welcome to my Systam  FreshBite!",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            }).then(() => {
                navigate('/home'); 
            });
        } else {
            Swal.fire({
                title: "Login Failed",
                text: "email or  password not found !",
                icon: "error",
                confirmButtonText: "Try Agin",
                confirmButtonColor: "#ffc107" 
            });
        }
    };

    return (
        <div>
            <div className="container-fluid vh-100">
                <div className="row h-100">
              
                    <div className="col-md-6 d-none d-md-block" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                        <div className="h-100 d-flex flex-column justify-content-center align-items-center text-white bg-dark bg-opacity-25">
                            <h1 className="display-3 fw-bold">FreshBite</h1>
                            <p className="lead">Your favorite flavors, delivered fast.</p>
                        </div>
                    </div>

                    <div className="col-md-6 d-flex flex-column align-items-center justify-content-center bg-light">
                        <div className="card shadow-sm border-0 p-4" style={{ width: '100%', maxWidth: '400px' }}>
                            <div className="text-center mb-4">
                                <Link to='/'>
                                    <img className='rounded-4' src="https://i.pinimg.com/1200x/eb/96/af/eb96af1f97f1447195b22359fac8a152.jpg" width='70px' alt="logo" />
                                </Link>
                                <h2 className="fw-bold text-warning">Welcome Back!</h2>
                                <p className="text-muted">Ready for another delicious meal?</p>
                            </div>

                            <form onSubmit={handleLogin}> 
                                <div className="mb-3">
                                    <label className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="admin@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter 123"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="d-flex justify-content-between mb-3">
                                    <div className="form-check">
                                        <input type="checkbox" className="form-check-input" id="remember" />
                                        <label className="form-check-label" htmlFor="remember">Remember me</label>
                                    </div>
                                    <a href="#" className="text-decoration-none text-warning small">Forgot Password?</a>
                                </div>

                                <button type="submit" className="btn btn-warning w-100 text-white fw-bold py-2">
                                    Sign In
                                </button>
                            </form>

                            <div className="text-center mt-4">
                                <p className="small">Don't have an account ? <Link to='/sigin' className="text-warning fw-bold text-decoration-none">Register</Link></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;
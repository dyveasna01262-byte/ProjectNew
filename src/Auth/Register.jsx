import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [address, setaddress] = useState('');
    const [name, setname] = useState('');
    const [tel, settal] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
            Swal.fire({
                title: "Register Successful!",
                text: "Welcome to my Systam  FreshBite!",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            }).then(() => {
                navigate('/home'); 
            });
    };

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        address: '',
        favoriteCuisine: 'Italian'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("New Chef Registered:", formData);
    };
    return (
        <div>
            <div className="container-fluid vh-100">
                <div className="row h-100">

                    <div
                        className="col-md-6 d-none d-md-block order-md-last"
                        style={{
                            backgroundImage: 'url("https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1000&q=80")',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    >
                        <div className="h-100 d-flex flex-column justify-content-center align-items-center text-white bg-dark bg-opacity-25 p-5 text-center">
                            <h1 className="display-4 fw-bold">Join the Community</h1>
                            <p className="lead">Unlock exclusive recipes and local delivery deals.</p>
                        </div>
                    </div>


                    <div className="col-md-6 d-flex align-items-center justify-content-center bg-white py-5">
                        <div className="card border-0 p-4 w-100" style={{ maxWidth: '450px' }}>
                            <div className="mb-4">
                                <div className=' d-flex justify-content-center flex-column align-items-center'>
                                    <Link to='/'>
                                        <img className=' rounded-4' src="https://i.pinimg.com/1200x/eb/96/af/eb96af1f97f1447195b22359fac8a152.jpg" width='70px' alt="" />
                                    </Link>
                                    <h2 className="fw-bold text-warning">Create Account</h2>
                                </div>
                                <p className="text-muted">Start your culinary journey with us.</p>
                            </div>

                            <form onSubmit={handleLogin}>
                                <div className="row">
                                    <div className="col-md-12 mb-3">
                                        <label className="form-label small fw-bold">Full Name</label>
                                        <input
                                            name="fullName"
                                            type="text"
                                            className="form-control"
                                            placeholder="Username"
                                            value={name}
                                            onChange={(e)=>setname(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Email Address</label>
                                    <input
                                        name="email"
                                        type="email"
                                        className="form-control"
                                        placeholder="exmple@gmail.com"
                                        value={email}
                                         onChange={(e)=>setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-bold">Delivery Address</label>
                                    <input
                                        name="address"
                                        type="text"
                                        className="form-control"
                                        placeholder="123 Flavor Street, PP City"
                                        value={address}
                                         onChange={(e)=>setaddress(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <label className="form-label small fw-bold">Password</label>
                                        <input
                                            name="password"
                                            type="password"
                                            className="form-control"
                                            placeholder='Password'
                                            value={password}
                                             onChange={(e)=>setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <label className="form-label small fw-bold">Tel </label>
                                        <input
                                            name="tel"
                                            type="number"
                                            className="form-control"
                                            placeholder='xxx-xxx-xxx'
                                            value={tel}
                                             onChange={(e)=>settal(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>



                                <button type="submit" className="btn btn-warning text-white w-100 fw-bold py-2 shadow-sm">
                                    Create Account
                                </button>
                            </form>

                            <div className="text-center mt-4">
                                <p className="small">Already have an account? <Link to='/login'><a href="#" className="text-warning  fw-bold text-decoration-none">Log in here</a></Link></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register

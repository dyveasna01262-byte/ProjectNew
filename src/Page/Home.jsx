import React, { useEffect, useState } from 'react'

import { Navbar, Nav, Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { ShoppingCart, Utensils, Clock, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
function Home() {
    const navigate = useNavigate();

    const handleCategoryClick = (cat) => {
        if (cat === "All") {
            navigate('/menu'); // ទៅកាន់ទំព័ររួម
        } else {
            navigate(`/menu/${cat.toLowerCase()}`); // ឧទាហរណ៍៖ /menu/asian
        }
    };
    const BASE_URL = "http://127.0.0.1:8000/";
    const categories = ["All"];
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // ទាញយក Token ដែលអ្នកបានរក្សាទុកក្នុង LocalStorage ពេល Login
                const token = localStorage.getItem('access_token');

                const response = await axios.get('http://127.0.0.1:8000/api/getproduct', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: 'application/json',
                    }
                });

                setData(response.data.data);
            } catch (error) {
                console.error("Error fetching data:", error.response ? error.response.data : error.message);
            }
        };
        fetchProducts();

    }, []);
    console.log(data);
    const featuredMeals = [
        { id: 1, name: "Gourmet Wagyu Burger", price: "$12.99", rating: 4.8, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500" },
        { id: 2, name: "Margherita Pizza", price: "$14.50", rating: 4.9, img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=500" },
        { id: 3, name: "Special Spicy Ramen", price: "$11.00", rating: 4.7, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=500" },
    ];
    return (
        <div>
            <div className="bg-light min-vh-100">

                <section className="py-5 text-white" style={{ background: 'linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200") center/cover' }}>
                    <Container className="py-5 text-center">
                        <h1 className="display-3 fw-bold mb-3">Delicious Food, <br /> Delivered to Your Door</h1>
                        <div className=' d-flex justify-content-center gap-2 align-items-center'>
                            <input className=' w-50 form-control' placeholder='...Search your food' type="text" />
                            <button className=' btn text-white btn-outline-danger'>Search</button>
                        </div>
                        <p className="lead mb-4">Choose from over  restaurants with lightning-fast delivery.</p>
                        <div className="d-flex justify-content-center gap-3">
                            <Link to='/card'><Button variant="danger" size="lg" className="rounded-pill px-5 py-3 shadow">Order Now</Button></Link>
                            <Link to='/menu'><Button variant="outline-light" size="lg" className="rounded-pill px-5 py-3">View Menu</Button></Link>
                        </div>
                    </Container>
                </section>

                {/* Categories Bar */}
                <Container className="my-5">
                    <div className="d-flex overflow-auto pb-2 gap-2 no-scrollbar">
                        {categories.map((cat, index) => (
                            <Button
                                key={index}
                               
                                variant="outline-secondary"
                                className="rounded-pill px-4 text-nowrap"
                                onClick={() => handleCategoryClick(cat)} 
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>
                </Container>

                {/* Popular Items */}
                <Container className="mb-5">
                    <div className="d-flex justify-content-between align-items-end mb-4">
                        <div>
                            <h2 className="fw-bold">Popular Dishes</h2>
                            <p className="text-muted">Most ordered items this week</p>
                        </div>
                        <Button variant="link" className="text-danger text-decoration-none">View All</Button>
                    </div>

                    <Row xs={1} md={2} lg={3} className=" g-4">
                        {data.map((item) => (
                            <Col key={item.id}>
                                <Card className="border-0 cart shadow-sm h-100 hover-card transition">
                                    <Card.Img variant="top" src={`${BASE_URL}${item.image}`} style={{ height: '220px', objectFit: 'cover' }} className="rounded-top" />
                                    <Card.Body>
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <Card.Title className="fw-bold mb-0">{item.p_name}</Card.Title>
                                            <span className="fw-bold text-success">$ {item.p_price}</span>
                                        </div>
                                        <div className="d-flex align-items-center mb-3 text-muted small">
                                            <Star size={16} className="text-warning fill-warning me-1" />
                                            <span className="fw-bold text-dark">{item.vote}</span>
                                            <span className="mx-2">•</span>
                                            <Clock size={16} className="me-1" />
                                            <span>20-30 min</span>
                                        </div>
                                        <Button variant="outline-danger" className="w-100 rounded-pill fw-bold">Add to Cart</Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>


            </div>
        </div>
    )
}

export default Home

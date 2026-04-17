import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, InputGroup, Badge, Nav } from 'react-bootstrap';
import { Search, Plus, Star, Leaf, Flame } from 'lucide-react';

const Menu = ({addcart}) => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchTerm, setSearchTerm] = useState("");

    const menuItems = [
        { id: 1, name: "Spicy Basil Chicken", category: "Asian", price: 9.50, rating: 4.5, isSpicy: true, isVeg: false, img: "https://images.unsplash.com/photo-1562607348-97bb1d34b3ff?q=80&w=400" },
        { id: 2, name: "Mushroom Risotto", category: "Pizza", price: 15.00, rating: 4.8, isSpicy: false, isVeg: true, img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=400" },
        { id: 3, name: "Classic Cheeseburger", category: "Burgers", price: 11.99, rating: 4.3, isSpicy: false, isVeg: false, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400" },
        { id: 4, name: "Avocado Toast", category: "Breakfast", price: 8.50, rating: 4.6, isSpicy: false, isVeg: true, img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=400" },
        { id: 5, name: "Truffle Fries", category: "Desserts", price: 6.00, rating: 4.9, isSpicy: false, isVeg: true, img: "https://images.unsplash.com/photo-1573082855173-1002e70e94e5?q=80&w=400" },
        { id: 6, name: "Pad Thai", category: "Asian", price: 12.50, rating: 4.7, isSpicy: true, isVeg: false, img: "https://images.unsplash.com/photo-1559311648-d46f4d8593d8?q=80&w=400" },
        { id: 8, name: "Pad Thai", category: "Drinks", price: 12.50, rating: 4.7, isSpicy: true, isVeg: false, img: "https://images.unsplash.com/photo-1559311648-d46f4d8593d8?q=80&w=400" },
        { id: 9, name: "Pad Thai", category: "Healthy", price: 12.50, rating: 4.7, isSpicy: true, isVeg: false, img: "https://images.unsplash.com/photo-1559311648-d46f4d8593d8?q=80&w=400" },
    ];

    const categories = ["All", ...new Set(menuItems.map(item => item.category))];

    const filteredItems = menuItems.filter(item => {
        const matchesCategory = activeCategory === "All" || item.category === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <Container className="py-5">
            
            <Row className="mb-5 align-items-center">
                <Col lg={6}>
                    <h2 className="fw-bold display-6 mb-1">Explore Our Menu</h2>
                    <p className="text-muted">Fresh ingredients, prepared with passion daily.</p>
                </Col>
                <Col lg={6}>
                    <InputGroup className="shadow-sm rounded-pill">
                        <InputGroup.Text className="bg-white border-end-0 ps-4">
                            <Search size={18} className="text-muted" />
                        </InputGroup.Text>
                        <Form.Control
                            placeholder="Search for your favorite dish..."
                            className="border-start-0 py-3"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </Col>
            </Row>

            <Row>
               
                <Col lg={3} className="d-none d-lg-block">
                    <div className="sticky-top" style={{ top: '100px' }}>
                        <h5 className="fw-bold mb-4">Categories</h5>
                        <Nav className="flex-column menu-nav">
                            {categories.map((cat) => (
                                <Nav.Link
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`py-3 px-4 rounded-3 mb-2 transition-all ${activeCategory === cat ? 'bg-danger text-white shadow' : 'text-dark bg-white border'}`}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {cat}
                                </Nav.Link>
                            ))}
                        </Nav>
                    </div>
                </Col>

                <Col className="d-lg-none mb-4">
                    <div className="d-flex overflow-auto pb-2  gap-2 no-scrollbar">
                        {categories.map((cat) => (
                            <Button
                                key={cat}
                                variant={activeCategory === cat ? "danger" : "outline-secondary"}
                                onClick={() => setActiveCategory(cat)}
                                className="rounded-pill text-nowrap px-4"
                            >
                                {cat}
                            </Button>
                        ))}
                    </div>
                </Col>

                <Col lg={9}>
                    <Row xs={1} sm={2} xl={3} className="g-4">
                        {filteredItems.map((item) => (
                            <Col key={item.id}>
                                <Card className="h-100 border-0 shadow-sm cart overflow-hidden menu-card">
                                    <div className="position-relative">
                                        <Card.Img
                                            variant="top"
                                            src={item.img}
                                            style={{ height: '200px', objectFit: 'cover' }}
                                        />
                                        <div className="position-absolute top-0 end-0 m-2 d-flex flex-column gap-1">
                                            {item.isVeg && <Badge bg="success" className="p-2"><Leaf size={14} /></Badge>}
                                            {item.isSpicy && <Badge bg="danger" className="p-2"><Flame size={14} /></Badge>}
                                        </div>
                                    </div>
                                    <Card.Body className="d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <h6 className="fw-bold mb-0 text-truncate" style={{ maxWidth: '140px' }}>{item.name}</h6>
                                            <span className="fw-bold text-danger">${item.price.toFixed(2)}</span>
                                        </div>
                                        <div className="d-flex align-items-center mb-3 text-muted small">
                                            <Star size={14} className="text-warning fill-warning me-1" />
                                            <span>{item.rating}</span>
                                            <span className="mx-2">|</span>
                                            <span>{item.category}</span>
                                        </div>
                                        <Button onClick={()=>{addcart(item)}} variant="danger" className="mt-auto w-100 rounded-pill d-flex align-items-center justify-content-center gap-2 py-2">
                                            <Plus size={18} /> Add to Order
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>

                    {filteredItems.length === 0 && (
                        <div className="text-center py-5">
                            <h4 className="text-muted">No items found matching your search.</h4>
                        </div>
                    )}
                </Col>
            </Row>
        </Container>
    );
};

export default Menu;
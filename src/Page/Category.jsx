import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const categories = [
  { id: 1, name: "Asian", img: "https://images.unsplash.com/photo-1512058560366-18510be2db19?q=80&w=300", color: "rgba(0,0,0,0.4)" },
  { id: 2, name: "Pizza", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=300", color: "rgba(0,0,0,0.4)" },
  { id: 3, name: "Burgers", img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=300", color: "rgba(0,0,0,0.4)" },
  { id: 4, name: "Breakfast", img: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?q=80&w=300", color: "rgba(0,0,0,0.4)" },
  { id: 5, name: "Desserts", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=300", color: "rgba(0,0,0,0.4)" },
  { id: 6, name: "Drinks", img: "https://images.unsplash.com/photo-1544145945-f904253d0c7b?q=80&w=300", color: "rgba(0,0,0,0.4)" },
  { id: 7, name: "Healthy", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=300", color: "rgba(0,0,0,0.4)" },
];

const CategoryGrid = ({ activeCategory, setActiveCategory }) => {
  return (
    <Container className="my-5">
      <h3 className="fw-bold mb-4">What's on your mind?</h3>
      
      {/* Scrollable Container for Mobile, Grid for Desktop */}
      <div className="d-flex d-md-grid gap-3 overflow-auto no-scrollbar pb-3" 
           style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))' }}>
        
        {/* "All" Category Option */}
        <Card 
          onClick={() => setActiveCategory("All")}
          className={`border-0 text-center shadow-sm position-relative overflow-hidden flex-shrink-0 ${activeCategory === "All" ? 'border border-danger border-2' : ''}`}
          style={{ width: '140px', height: '140px', cursor: 'pointer', borderRadius: '15px' }}
        >
          <Card.Body className="d-flex align-items-center justify-content-center bg-danger text-white">
            <h5 className="fw-bold m-0">All Menu</h5>
          </Card.Body>
        </Card>

        {categories.map((cat) => (
          <Card 
            key={cat.id}
            onClick={() => setActiveCategory(cat.name)}
            className={`border-0 text-center shadow-sm position-relative overflow-hidden flex-shrink-0 hover-zoom ${activeCategory === cat.name ? 'ring-active' : ''}`}
            style={{ width: '140px', height: '140px', cursor: 'pointer', borderRadius: '15px' }}
          >
            {/* Background Image */}
            <Card.Img 
              src={cat.img} 
              className="h-100 w-100 object-fit-cover position-absolute" 
            />
            {/* Dark Overlay */}
            <div 
              className="position-absolute h-100 w-100 d-flex align-items-center justify-content-center transition-all"
              style={{ 
                background: activeCategory === cat.name ? 'rgba(220, 53, 69, 0.7)' : cat.color,
                zIndex: 1 
              }}
            >
              <Card.Title className="text-white fw-bold m-0 fs-5">{cat.name}</Card.Title>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
};

export default CategoryGrid;
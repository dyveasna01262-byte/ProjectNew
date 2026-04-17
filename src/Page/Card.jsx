import React from 'react';
import { Offcanvas, Button, ListGroup, Image, Badge } from 'react-bootstrap';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';

const Card = ({ show, handleClose, cartItems, updateQuantity, removeItem }) => {
    // Calculate Total Price
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const deliveryFee = cartItems.length > 0 ? 2.50 : 0;
    const total = subtotal + deliveryFee;

    return (
        <Offcanvas show={show} onHide={handleClose} placement="end" className="shadow-lg">
            <Offcanvas.Header closeButton className="border-bottom">
                <Offcanvas.Title className="fw-bold d-flex align-items-center">
                    <ShoppingBag className="me-2 text-danger" /> Your Order
                    <Badge bg="danger" pill className="ms-2 fs-6">{cartItems.length}</Badge>
                </Offcanvas.Title>
            </Offcanvas.Header>

            <Offcanvas.Body className="d-flex flex-column p-0">
                {cartItems.length === 0 ? (
                    <div className="text-center mt-5 px-4">
                        <div className="bg-light rounded-circle d-inline-block p-4 mb-3">
                            <ShoppingBag size={48} className="text-muted" />
                        </div>
                        <h5 className="fw-bold">Your cart is empty</h5>
                        <p className="text-muted">Add some delicious items from the menu to get started!</p>
                        <Button variant="danger" onClick={handleClose} className="rounded-pill px-4 mt-2">
                            Browse Menu
                        </Button>
                    </div>
                ) : (
                    <>
                        <ListGroup variant="flush" className="flex-grow-1 overflow-auto px-3">
                            {cartItems.map((item) => (
                                <ListGroup.Item key={item.id} className="py-3 border-bottom border-light px-0">
                                    <div className="d-flex align-items-center">
                                        <Image
                                            src={item.img}
                                            rounded
                                            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                            className="me-3"
                                        />
                                        <div className="flex-grow-1">
                                            <h6 className="mb-0 fw-bold">{item.name}</h6>
                                            <span className="text-danger fw-semibold">${(item.price * item.quantity).toFixed(2)}</span>

                                            <div className="d-flex align-items-center mt-2 bg-light rounded-pill w-fit-content px-2 py-1">
                                                <Button
                                                    variant="link"
                                                    size="sm"
                                                    className="text-dark p-0 mx-1"
                                                    onClick={() => updateQuantity(item.id, -1)}
                                                >
                                                    <Minus size={14} strokeWidth={3} />
                                                </Button>
                                                <span className="mx-2 fw-bold small">{item.quantity}</span>
                                                <Button
                                                    variant="link"
                                                    size="sm"
                                                    className="text-dark p-0 mx-1"
                                                    onClick={() => updateQuantity(item.id, 1)}
                                                >
                                                    <Plus size={14} strokeWidth={3} />
                                                </Button>
                                            </div>
                                        </div>
                                        <Button
                                            variant="link"
                                            className="text-muted p-0"
                                            onClick={() => removeItem(item.id)}
                                        >
                                            <Trash2 size={18} />
                                        </Button>
                                    </div>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>

                       
                        <div className="p-4 bg-white border-top mt-auto shadow-sm">
                            <div className="d-flex justify-content-between mb-2">
                                <span className="text-muted">Subtotal</span>
                                <span className="fw-bold">${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3">
                                <span className="text-muted">Delivery Fee</span>
                                <span className="fw-bold">${deliveryFee.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-4 border-top pt-3">
                                <h5 className="fw-bold">Total</h5>
                                <h5 className="fw-bold text-danger">${total.toFixed(2)}</h5>
                            </div>
                            <Button variant="danger" className="w-100 py-3 rounded-pill fw-bold fs-5 shadow-sm">
                                Confirm Order
                            </Button>
                            <p className="text-center small text-muted mt-3 mb-0">
                                Prices include estimated service fees.
                            </p>
                        </div>
                    </>
                )}
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default Card

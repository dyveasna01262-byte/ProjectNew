import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Nav, Navbar, Form } from 'react-bootstrap';
import { LayoutDashboard, Utensils, Users, Mail, ShoppingBag, Search, Bell } from 'lucide-react';
import { CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis } from 'recharts';
import { RechartsDevtools } from "@recharts/devtools";
import { Button, Modal } from 'react-bootstrap';
import { useEffect } from 'react';
import axios from 'axios';

const BASE_URL = "http://127.0.0.1:8000/";
const Dashbord = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {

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
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    vote: 0,
    category: 'Asian',
    qty: 0,
    des: '',
    image: null
  });

  // Function សម្រាប់ចាប់យកតម្លៃពេល User វាយបញ្ចូល
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] }); // ចាប់យក File រូបភាព
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Function សម្រាប់ផ្ញើទៅ API
  const handleSave = async () => {
    const token = localStorage.getItem('access_token');
    const dataToSend = new FormData();

    dataToSend.append('p_name', formData.name);
    dataToSend.append('p_price', formData.price);
    dataToSend.append('p_qty', formData.qty);
    dataToSend.append('description', formData.des);
    dataToSend.append('vote', formData.vote);
    dataToSend.append('category', formData.category);

    if (formData.image) {
      dataToSend.append('image', formData.image);
    }
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/add', dataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}` // បន្ថែម Token នៅទីនេះ
        }
      });

      if (response.status === 200 || response.status === 201) {
        alert("You add success!");
        setFormData({ name: '', price: '', vote: 0, category: 'Asian', qty: 0, des: '', image: null });
        handleClose();

      }
    } catch (error) {
      console.error("Error saving data:", error.response ? error.response.data : error.message);
    }
  };

  const [user, setuser] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {

        const token = localStorage.getItem('access_token');

        const response = await axios.get('http://127.0.0.1:8000/api/user', {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          }
        });

        setuser(response.user.data);
      } catch (error) {
        console.error("Error fetching data:", error.response ? error.response.data : error.message);
      }
    };
    fetchProducts();

  }, []);

  const customers = [
    { id: 101, name: 'Sarah Miller', email: 'sarah@example.com', orders: 12, spend: '$240' },
    { id: 102, name: 'Mark Wilson', email: 'm.wilson@example.com', orders: 5, spend: '$85' },
  ];

  const messages = [
    { id: 1, from: 'Sarah Miller', subject: 'Late Delivery', date: '2 mins ago', status: 'Unread' },
    { id: 2, from: 'James Bond', subject: 'Refund Request', date: '1 hour ago', status: 'Read' },
  ];

  // --- View Switcher ---
  // --- View Switcher ---
  const renderView = () => {
    switch (activeTab) {
      // កែត្រង់នេះ៖ ប្តូរ menuItems ទៅជា data និងបញ្ជូន baseUrl ទៅជាមួយ
      case 'items':
        return <ItemsView data={data} baseUrl={BASE_URL} />;

      case 'customers':
        return <CustomersView data={customers} />;

      case 'contact':
        return <ContactView data={messages} />;

      default:
        return <DashboardView />;
    }
  };

  return (
    <Container fluid className="p-0">
      <Row className="g-0">
        {/* SIDEBAR */}
        <Col md={2} className="bg-dark vh-100 sticky-top p-3 text-white">
          <div className="d-flex align-items-center mb-5 mt-2 px-2">
            <div className="bg-warning rounded p-2 me-2">
              <ShoppingBag size={24} color="black" />
            </div>
            <h5 className="mb-0 fw-bold">YumAdmin</h5>
          </div>

          <Nav className="flex-column gap-2">
            <SidebarLink active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <SidebarLink active={activeTab === 'items'} onClick={() => setActiveTab('items')} icon={<Utensils size={18} />} label="Food Menu" />
            <SidebarLink active={activeTab === 'customers'} onClick={() => setActiveTab('customers')} icon={<Users size={18} />} label="Customers" />
            <SidebarLink active={activeTab === 'contact'} onClick={() => setActiveTab('contact')} icon={<Mail size={18} />} label="Messages" />
          </Nav>
          <div className='h-50 mt-5 d-flex justify-content-end align-items-center flex-column '>
            <img className=' rounded-circle' src="https://i.pinimg.com/736x/56/3d/3e/563d3e1223a5794d8224c1eae03daa7b.jpg" width={'100px'} alt="" />
            <h4 className='text-black' >Hello , Admin</h4><br />
            <button className='btn btn-outline-danger'>Logout</button>
          </div>
        </Col>

        {/* MAIN CONTENT */}
        <Col md={10} className="bg-light min-vh-100">
          <Navbar bg="white" className="px-4 py-3 border-bottom sticky-top">
            <Form className="d-flex w-50">
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><Search size={18} /></span>
                <Form.Control type="search" placeholder="Search orders..." className="bg-light border-0" />
              </div>
            </Form>
            <div className="ms-auto d-flex align-items-center gap-3">
              <Bell size={20} className="text-muted cursor-pointer" />
              <div className="vr mx-2"></div>
              <span className="fw-semibold">Admin User</span>
            </div>
          </Navbar>

          <div className="p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3 className="fw-bold text-capitalize">{activeTab.replace('-', ' ')}</h3>

              {activeTab === 'items' && (
                <Button
                  id='btnadd'
                  variant="warning"
                  className="fw-bold px-4"
                  onClick={handleShow} // បន្ថែមសម្រាប់ចុចបើក
                >
                  + Add Dish
                </Button>
              )}
            </div>

            {renderView()}
            <Modal show={show} onHide={handleClose} centered>
              <Modal.Header closeButton>
                <Modal.Title>Add new Dishes</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <div className=' mb-2'>
                  <label className=' form-label'>Dish Name</label>
                  {/* ថែម name, value និង onChange */}
                  <input name='name' value={formData.name} onChange={handleChange} className=' form-control' type="text" />
                </div>

                <div className=' d-flex justify-content-center gap-3 mb-2'>
                  <label className=' form-label'> Price </label>
                  <input name='price' value={formData.price} onChange={handleChange} className=' form-control' type="text" />

                  <label className=' form-label'>Vote </label>
                  <input name='vote' value={formData.vote} onChange={handleChange} className=' form-control' type="number" />
                </div>

                <div className=' mb-2'>
                  <label className=' form-label'>Category </label>
                  <select name="category" value={formData.category} onChange={handleChange} className=' form-select'>
                    <option value="Asian">Asian</option>
                    <option value="Burgers">Burgers</option>
                    <option value="Pizza">Pizza</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Breakfast">Breakfast</option>
                    <option value="Drinks">Drinks</option>
                    <option value="Healthy">Healthy</option>
                  </select>
                </div>

                <div className=' mb-2'>
                  <label className=' form-label'>Qty </label>
                  <input name='qty' value={formData.qty} onChange={handleChange} className=' form-control' type="number" />
                </div>

                <div className=' mb-2'>
                  <label className=' form-label'>Description </label>
                  {/* ប្រើ name='des' ឱ្យត្រូវជាមួយ State */}
                  <input name='des' value={formData.des} onChange={handleChange} className=' form-control' type="text" />
                </div>

                <div className=' mb-2'>
                  <label className=' form-label'>Image </label>
                  {/* onChange សម្រាប់ File */}
                  <input name='image' onChange={handleChange} className=' form-control' type="file" />
                </div>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                  Cancel
                </Button>
                <Button variant="warning" onClick={handleSave}>
                  save
                </Button>
              </Modal.Footer>
            </Modal>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

const data = [
  { name: 'sale', uv: 30 },
  { name: 'Oder', uv: 45 },
  { name: 'customer', uv: 28 },
  { name: 'rating', uv: 80 },
  { name: 'Iteam', uv: 99 },
];
const DashboardView = () => (
  <Row className="g-4 ">
    <Col className='cart' md={3}><StatCard title="Total Sales" val="$12,450" color="success" text="+12% since last week" /></Col>
    <Col className='cart' md={3}><StatCard title="Orders" val="456" color="primary" text="24 pending" /></Col>
    <Col className='cart' md={3}><StatCard title="Customers" val="1,205" color="info" text="15 new today" /></Col>
    <Col className='cart' md={3}><StatCard title="Avg. Rating" val="4.8" color="warning" text="Based on 500 reviews" /></Col>
    <Col md={12}>
      <Card className="border-0  shadow-sm p-4 text-center py-5">
        <div className='d-flex justify-content-center align-items-center' style={{ width: '100%', height: 400 }}>
          <LineChart
            style={{ width: '100%', height: '100%', aspectRatio: 1.618, maxWidth: 600 }}
            responsive
            data={data}
            margin={{
              top: 20,
              right: 20,
              bottom: 5,
              left: 0,
            }}
          >
            <CartesianGrid stroke="#aaa" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="uv" stroke="purple" strokeWidth={2} name="My data series name" />
            <XAxis dataKey="name" height={50} />
            <YAxis width="auto" label={{ value: 'UV', position: 'insideLeft', angle: -90 }} />
            <Legend align="right" />
            <Tooltip />
            <RechartsDevtools />
          </LineChart>
        </div>
      </Card>
    </Col>
  </Row>
);

const ItemsView = ({ data, baseUrl }) => (
  <Card className="border-0 shadow-sm">
    <Table hover responsive className="mb-0 text-center">
      <thead className="bg-light">
        <tr>
          <th>
            Image
          </th>
          <th className="ps-4">Dish Name</th>
          <th>Category</th>
          <th>Price</th>
          <th>vote</th>
          <th>Description</th>
          <th>Status</th>
          <th className="text-center pe-4">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item.id} className="align-middle">
            <td> <img src={`${baseUrl}${item.image}`} className='rounded-circle' width={'40px'} alt="" /></td>
            <td className="ps-4 fw-semibold">{item.p_name}</td>
            <td>{item.category}</td>
            <td>${item.p_price ? Number(item.p_price).toFixed(2) : '0.00'}</td>
            <td>{item.vote}</td>
            <td>{item.description}</td>
            <td>
              <Badge bg={item.p_qty > 10 ? 'success' : 'danger'}  >{item.p_qty > 10 ? 'In stock' : 'Low stock'} {item.p_qty}</Badge>
            </td>

            <td className="text-center pe-4">
              <Button variant="link" size="sm" className="text-primary underline">Edit</Button>
              <Button variant="link" size="sm" className="text-danger underline">Delete</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </Card>
);

const CustomersView = ({ data }) => (
  <Card className="border-0 shadow-sm">
    <Table hover responsive text-center className="mb-0">
      <thead className="bg-light">
        <tr>
          <th class Name="ps-4">Name</th>
          <th>Email</th>
          <th>Tel</th>
          <th>Address</th>
          <th>Total Orders</th>
          <th>Total Spend</th>
          <th className="text-end pe-4">Manage</th>
        </tr>
      </thead>
      <tbody>
        {data.map(c => (
          <tr key={c.id} className="align-middle">
            <td className="ps-4 fw-bold">{c.name}</td>
            <td>{c.email}</td>
            <td>060683327</td>
            <td>pp</td>
            <td>{c.orders}</td>
            <td>{c.spend}</td>
            <td className="text-end pe-4">
              <Button variant="outline-dark" size="sm">History</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </Card>
);

const ContactView = ({ data }) => (
  <Card className="border-0 shadow-sm">
    <div className="list-group list-group-flush">
      {data.map(msg => (
        <div key={msg.id} className="list-group-item p-3 d-flex justify-content-between align-items-center">
          <div>
            <h6 className={`mb-1 ${msg.status === 'Unread' ? 'fw-bold' : ''}`}>
              {msg.from} <small className="text-muted ms-2">• {msg.date}</small>
            </h6>
            <p className="mb-0 text-muted small">{msg.subject}</p>
          </div>
          <Button variant={msg.status === 'Unread' ? 'primary' : 'light'} size="sm">Reply</Button>
        </div>
      ))}
    </div>
  </Card>
);

// --- Helpers ---
const SidebarLink = ({ active, onClick, icon, label }) => (
  <Nav.Link
    onClick={onClick}
    className={`d-flex align-items-center gap-3 px-3 py-2 rounded-3 transition-all ${active ? 'bg-warning text-dark fw-bold shadow' : 'text-white-50 hover-bg-dark'}`}
  >
    {icon} {label}
  </Nav.Link>
);

const StatCard = ({ title, val, color, text }) => (
  <Card className="border-0 shadow-sm h-100">
    <Card.Body>
      <p className="text-muted small mb-1 fw-bold text-uppercase">{title}</p>
      <h3 className={`fw-bold text-${color} mb-1`}>{val}</h3>
      <small className="text-muted">{text}</small>
    </Card.Body>
  </Card>
);


export default Dashbord;
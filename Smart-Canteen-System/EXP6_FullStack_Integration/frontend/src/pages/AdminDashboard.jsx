import { useEffect, useState } from 'react';
import {
  createFoodApi,
  deleteFoodApi,
  getFoodsApi,
  getOrdersApi,
  updateFoodApi,
  updateOrderStatusApi,
} from '../services/api.js';

const EMPTY_FOOD = {
  foodName: '',
  category: 'Breakfast',
  description: '',
  price: '',
  image: '/images/idli.png',
  availability: true,
};

const ORDER_STATUSES = ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'];

function AdminDashboard() {
  const [tab, setTab] = useState('overview');
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [foodForm, setFoodForm] = useState(EMPTY_FOOD);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const refreshAll = async () => {
    try {
      const [foodRes, orderRes] = await Promise.all([getFoodsApi(), getOrdersApi()]);
      setFoods(foodRes.data?.data || []);
      setOrders(orderRes.data?.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load admin data.');
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const flash = (msg) => {
    setMessage(msg);
    setError('');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleSaveFood = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await updateFoodApi(editingId, { ...foodForm, price: Number(foodForm.price) });
        flash('Food item updated successfully.');
      } else {
        await createFoodApi({ ...foodForm, price: Number(foodForm.price) });
        flash('Food item added successfully.');
      }
      setFoodForm(EMPTY_FOOD);
      setEditingId(null);
      refreshAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save food item.');
    }
  };

  const handleEditFood = (food) => {
    setEditingId(food._id);
    setFoodForm({
      foodName: food.foodName,
      category: food.category,
      description: food.description,
      price: String(food.price),
      image: food.image || '/images/idli.png',
      availability: food.availability,
    });
    setTab('foods');
  };

  const handleDeleteFood = async (id) => {
    try {
      await deleteFoodApi(id);
      flash('Food item deleted.');
      refreshAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete food item.');
    }
  };

  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      await updateOrderStatusApi(orderId, orderStatus);
      flash(`Order status updated to ${orderStatus}.`);
      refreshAll();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update order status.');
    }
  };

  const pendingCount = orders.filter((o) => o.orderStatus === 'Pending').length;
  const completedCount = orders.filter((o) => o.orderStatus === 'Completed').length;

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Admin Dashboard</h1>
        <p className="section-sub">Manage FreshBite menu items and customer orders.</p>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <div className="admin-layout">
          <aside className="admin-sidebar">
            <h3 style={{ marginBottom: '6px' }}>Admin Menu</h3>
            <button type="button" className={`sidebar-btn ${tab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>
              Overview
            </button>
            <button type="button" className={`sidebar-btn ${tab === 'foods' ? 'active' : ''}`} onClick={() => setTab('foods')}>
              Manage Foods
            </button>
            <button type="button" className={`sidebar-btn ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>
              Manage Orders
            </button>
          </aside>

          <div>
            {tab === 'overview' && (
              <div className="stats-grid">
                <div className="stat-card"><span>Total Food Items</span><strong>{foods.length}</strong></div>
                <div className="stat-card"><span>Total Orders</span><strong>{orders.length}</strong></div>
                <div className="stat-card"><span>Pending Orders</span><strong>{pendingCount}</strong></div>
                <div className="stat-card"><span>Completed Orders</span><strong>{completedCount}</strong></div>
              </div>
            )}

            {tab === 'foods' && (
              <div style={{ display: 'grid', gap: '20px' }}>
                <form className="card" onSubmit={handleSaveFood}>
                  <h2 className="section-title">{editingId ? 'Edit Food Item' : 'Add New Food Item'}</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px' }}>
                    <div className="form-group">
                      <label>Food Name</label>
                      <input className="form-input" value={foodForm.foodName} onChange={(e) => setFoodForm({ ...foodForm, foodName: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>Category</label>
                      <select className="form-input" value={foodForm.category} onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })}>
                        <option>Breakfast</option>
                        <option>Lunch</option>
                        <option>Dinner</option>
                        <option>Snacks</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Price (₹)</label>
                      <input type="number" min="1" className="form-input" value={foodForm.price} onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })} required />
                    </div>
                    <div className="form-group">
                      <label>Image Path</label>
                      <input className="form-input" value={foodForm.image} onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <input className="form-input" value={foodForm.description} onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })} required />
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <label style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                      <input type="checkbox" checked={foodForm.availability} onChange={(e) => setFoodForm({ ...foodForm, availability: e.target.checked })} />
                      Available
                    </label>
                    <button type="submit" className="btn btn-primary">{editingId ? 'Update Food' : 'Add Food'}</button>
                    {editingId && (
                      <button type="button" className="btn btn-outline" onClick={() => { setEditingId(null); setFoodForm(EMPTY_FOOD); }}>
                        Cancel Edit
                      </button>
                    )}
                  </div>
                </form>

                <div className="card" style={{ overflowX: 'auto' }}>
                  <h2 className="section-title">Food Menu Table</h2>
                  <table className="data-table">
                    <thead>
                      <tr><th>Name</th><th>Category</th><th>Price</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {foods.map((food) => (
                        <tr key={food._id}>
                          <td>{food.foodName}</td>
                          <td>{food.category}</td>
                          <td>₹{food.price}</td>
                          <td>{food.availability ? 'Available' : 'Unavailable'}</td>
                          <td style={{ display: 'flex', gap: '8px' }}>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => handleEditFood(food)}>Edit</button>
                            <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDeleteFood(food._id)}>Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'orders' && (
              <div className="card" style={{ overflowX: 'auto' }}>
                <h2 className="section-title">Customer Orders</h2>
                {orders.length === 0 ? (
                  <p style={{ color: 'var(--muted)' }}>No orders placed yet.</p>
                ) : (
                  <table className="data-table">
                    <thead>
                      <tr><th>Customer</th><th>Contact</th><th>Items</th><th>Total</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order._id}>
                          <td>{order.customerName}</td>
                          <td>{order.customerEmail}<br />{order.phoneNumber}</td>
                          <td>{order.items.map((i) => `${i.foodName} ×${i.quantity}`).join(', ')}</td>
                          <td>₹{order.totalAmount}</td>
                          <td>
                            <select
                              className="form-input"
                              value={order.orderStatus}
                              onChange={(e) => handleStatusChange(order._id, e.target.value)}
                            >
                              {ORDER_STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AdminDashboard;

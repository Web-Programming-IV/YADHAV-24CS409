/**
 * Socket.IO Event & Room Handler
 * Experiment 7 - Real-Time Smart Canteen
 *
 * Rooms:
 *   - `admin-room`      : Authenticated Admin users only
 *   - `user:<userId>`   : Private room for each authenticated student
 *   - `order:<orderId>` : Specific order tracking room (verified owner or Admin)
 *
 * Events:
 *   - connection
 *   - disconnect
 *   - join-order-room
 *   - new-order
 *   - order-status-updated
 *   - order-notification
 */
const mongoose = require('mongoose');
const Order = require('../models/Order');

const STUDENT_STATUS_MESSAGES = {
  'Order Placed': 'Your order has been placed successfully.',
  Pending: 'Your order is pending confirmation from the canteen.',
  Preparing: 'Your food is being prepared fresh.',
  'Ready for Pickup': 'Your order is ready for pickup at the counter!',
  Completed: 'Your order has been completed. Enjoy your meal!',
  Cancelled: 'Your order has been cancelled.',
};

function setupSocketHandler(io) {
  io.on('connection', (socket) => {
    const user = socket.user;
    console.log(`Socket connected: ${socket.id} (${user.email} - ${user.role})`);

    // Join personal user room for private notifications
    socket.join(`user:${user._id}`);

    // Admins also join the dedicated admin room
    if (user.role === 'Admin') {
      socket.join('admin-room');
    }

    // Event: join-order-room (authorized per order ownership or Admin role)
    socket.on('join-order-room', async (orderId, ack) => {
      try {
        if (!orderId || !mongoose.Types.ObjectId.isValid(orderId)) {
          if (typeof ack === 'function') {
            ack({ success: false, message: 'Invalid order ID.' });
          }
          return;
        }

        const order = await Order.findById(orderId).select('user');
        if (!order) {
          if (typeof ack === 'function') {
            ack({ success: false, message: 'Order not found.' });
          }
          return;
        }

        const isOwner = String(order.user) === String(user._id);
        const isAdmin = user.role === 'Admin';
        if (!isOwner && !isAdmin) {
          if (typeof ack === 'function') {
            ack({ success: false, message: 'Unauthorized to track this order.' });
          }
          return;
        }

        socket.join(`order:${orderId}`);
        if (typeof ack === 'function') {
          ack({ success: true, room: `order:${orderId}` });
        }
      } catch {
        if (typeof ack === 'function') {
          ack({ success: false, message: 'Unable to join order room.' });
        }
      }
    });

    // Event: disconnect
    socket.on('disconnect', (reason) => {
      console.log(`Socket disconnected: ${socket.id} (${reason})`);
    });
  });
}

// Helper: broadcast when a student places a new order
function emitNewOrder(io, order) {
  if (!io || !order) return;

  io.to('admin-room').emit('new-order', order);
  io.to('admin-room').emit('order-notification', {
    id: `admin-${order._id}-${Date.now()}`,
    type: 'new-order',
    title: 'New Food Order Received',
    message: `New order from ${order.customerName} (₹${order.totalAmount}).`,
    orderId: String(order._id),
    timestamp: new Date().toISOString(),
  });

  io.to(`user:${order.user}`).emit('order-notification', {
    id: `student-${order._id}-${Date.now()}`,
    type: 'order-placed',
    title: 'Order Placed',
    message: STUDENT_STATUS_MESSAGES['Order Placed'],
    orderId: String(order._id),
    timestamp: new Date().toISOString(),
  });
}

// Helper: broadcast when an Admin updates an order status
function emitOrderStatusUpdated(io, order) {
  if (!io || !order) return;

  const statusMessage =
    STUDENT_STATUS_MESSAGES[order.orderStatus] ||
    `Order status updated to ${order.orderStatus}.`;

  // Notify everyone authorized in the order room, the owner's private room, and admins
  io.to(`order:${order._id}`).emit('order-status-updated', order);
  io.to(`user:${order.user}`).emit('order-status-updated', order);
  io.to('admin-room').emit('order-status-updated', order);

  io.to(`user:${order.user}`).emit('order-notification', {
    id: `status-${order._id}-${Date.now()}`,
    type: 'status-update',
    title: `Status: ${order.orderStatus}`,
    message: statusMessage,
    orderId: String(order._id),
    status: order.orderStatus,
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  setupSocketHandler,
  emitNewOrder,
  emitOrderStatusUpdated,
  STUDENT_STATUS_MESSAGES,
};

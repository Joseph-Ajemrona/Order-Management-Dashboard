const ordersData = [
  { id: '#1043', product: 'iPhone 15', date: 'Oct 20, 2025', price: '$1,099', payment: 'Card', status: 'Shipped' },
  { id: '#1044', product: 'QLED TV', date: 'Oct 19, 2025', price: '$2,499', payment: 'PayPal', status: 'Pending' },
  { id: '#1045', product: 'MacBook', date: 'Oct 18, 2025', price: '$1,799', payment: 'Card', status: 'Shipped' },
  { id: '#1046', product: 'PS5', date: 'Oct 18, 2025', price: '$499', payment: 'Card', status: 'Cancelled' },
  { id: '#1047', product: 'Apple Watch', date: 'Oct 17, 2025', price: '$799', payment: 'PayPal', status: 'Shipped' },
  { id: '#1048', product: 'Generator', date: 'Oct 17, 2025', price: '$1,299', payment: 'Card', status: 'Pending' },
  { id: '#1049', product: 'Sound Bar', date: 'Oct 16, 2025', price: '$399', payment: 'Cash', status: 'Shipped' },
  { id: '#1050', product: 'Sneakers', date: 'Oct 15, 2025', price: '$99', payment: 'Card', status: 'Shipped' },
  { id: '#1051', product: 'Dell XPS', date: 'Oct 14, 2025', price: '$1,249', payment: 'Card', status: 'Cancelled' },
  { id: '#1052', product: 'Pixel 9', date: 'Oct 13, 2025', price: '$999', payment: 'PayPal', status: 'Pending' },
];

function init() {
  renderOrders(ordersData);
  updateStats(ordersData);
  setupSearch();
}

function renderOrders(orders) {
  const listContainer = document.getElementById('orders-list');
  listContainer.innerHTML = '';
  
  const headerHTML = `
    <div class="order-row-container header">
      <div class="order-id-container"><p>Order ID</p></div>
      <div class="product-name-container"><p>Product</p></div>
      <div class="date-container"><p>Date</p></div>
      <div class="price-container"><p>Price</p></div>
      <div class="payment-container"><p>Payment</p></div>
      <div class="status-container"><p>Status</p></div>
    </div>
  `;
  listContainer.innerHTML += headerHTML;

  if (orders.length === 0) {
    listContainer.innerHTML += '<p style="text-align:center; padding: 2rem; color: #6b7280;">No orders found.</p>';
    return;
  }

  orders.forEach(order => {
    const statusClass = order.status.toLowerCase();
    const rowHTML = `
      <div class="order-row-container">
        <div class="order-id-container"><p>${order.id}</p></div>
        <div class="product-name-container"><p>${order.product}</p></div>
        <div class="date-container"><p>${order.date}</p></div>
        <div class="price-container"><p>${order.price}</p></div>
        <div class="payment-container"><p>${order.payment}</p></div>
        <div class="status-container ${statusClass}"><p>${order.status}</p></div>
      </div>
    `;
    listContainer.innerHTML += rowHTML;
  });
}

function updateStats(orders) {
  const total = orders.length;
  const pending = orders.filter(o => o.status === 'Pending').length;
  const shipped = orders.filter(o => o.status === 'Shipped').length;
  const cancelled = orders.filter(o => o.status === 'Cancelled').length;

  document.getElementById('stat-total').innerText = total.toLocaleString();
  document.getElementById('stat-pending').innerText = pending.toLocaleString();
  document.getElementById('stat-shipped').innerText = shipped.toLocaleString();
  document.getElementById('stat-cancelled').innerText = cancelled.toLocaleString();
}

function setupSearch() {
  const searchInput = document.getElementById('search-input');
  searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = ordersData.filter(order => 
      order.product.toLowerCase().includes(term) ||
      order.id.toLowerCase().includes(term) ||
      order.status.toLowerCase().includes(term)
    );
    renderOrders(filtered);
    updateStats(filtered);
  });
}

function setActiveNav(element) {
  const items = document.querySelectorAll('.nav-item-container');
  items.forEach(item => item.classList.remove('active'));
  element.classList.add('active');
}

function exportData() {
  alert('Export functionality would go here! (e.g. download CSV)');
}

document.addEventListener('DOMContentLoaded', init);

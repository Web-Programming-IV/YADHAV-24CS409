const TRACKING_STEPS = [
  'Order Placed',
  'Pending',
  'Preparing',
  'Ready for Pickup',
  'Completed',
];

function OrderTracker({ currentStatus }) {
  if (currentStatus === 'Cancelled') {
    return (
      <div className="alert alert-error" style={{ textAlign: 'center' }}>
        <strong>Order Cancelled:</strong> This order was cancelled by the canteen.
      </div>
    );
  }

  const activeIndex = TRACKING_STEPS.indexOf(currentStatus);

  return (
    <div className="tracker" role="list" aria-label="Order progress tracker">
      {TRACKING_STEPS.map((step, idx) => {
        const state =
          idx < activeIndex ? 'done' : idx === activeIndex ? 'active' : 'upcoming';
        return (
          <div className={`tracker-step ${state}`} key={step} role="listitem">
            <div className="tracker-circle">
              {idx < activeIndex ? '✓' : idx + 1}
            </div>
            <div className="tracker-label">{step}</div>
          </div>
        );
      })}
    </div>
  );
}

export default OrderTracker;

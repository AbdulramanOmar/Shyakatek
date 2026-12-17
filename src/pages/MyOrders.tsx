import { useMyOrders } from "../lib/queries";

const MyOrders = () => {
  const { data: orders, isLoading, error } = useMyOrders();

  if (isLoading) return <div>Loading your orders...</div>;
  if (error) return <div>Error loading orders</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      {orders?.length === 0 ? (
        <p>You have no orders yet.</p>
      ) : (
        <div className="grid gap-4">
          {orders?.map((order: any) => (
            <div key={order._id} className="border p-4 rounded shadow">
              <div className="flex justify-between mb-2">
                <span className="font-bold">Order #{order._id}</span>
                <span className="text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Status: {order.status}</span>
                <span>Total: ${order.totalAmount}</span>
              </div>
              <div className="text-sm text-gray-600">
                {order.items.length} items
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;

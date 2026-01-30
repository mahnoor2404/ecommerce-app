import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useOrderHistory } from "./useOrderHistory";

const OrderHistoryUI = () => {
  const { currentUser } = useAuth();

  const {
    orders,
    loading,
    filterStatus,
    setFilterStatus,
    filteredOrders,
    formatDate,
    calculateOrderTotal,
    getOrderStatusColor,
    getOrderStats,
    handleReorder
  } = useOrderHistory(currentUser);

  const stats = getOrderStats();

  if (!currentUser) return <Navigate to="/signin" replace />;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden">
      <div className="absolute w-64 h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-32 -left-32 opacity-10"></div>
      <div className="absolute w-56 h-56 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-bl-full rounded-tr-full -bottom-24 -right-24 opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        <HeaderSection />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Orders" value={stats.totalOrders} />
          <StatCard label="Pending" value={stats.pendingOrders} color="yellow" />
          <StatCard label="Completed" value={stats.completedOrders} color="green" />
          <StatCard
            label="Total Spent"
            value={`Rs ${stats.totalSpent.toLocaleString("en-PK")}`}
            color="amber"
          />
        </div>

        <FilterTabs
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          orders={orders}
        />

        {filteredOrders.length === 0 ? (
          <EmptyOrderState filterStatus={filterStatus} />
        ) : (
          <OrderList
            orders={filteredOrders}
            formatDate={formatDate}
            calculateOrderTotal={calculateOrderTotal}
            getOrderStatusColor={getOrderStatusColor}
            handleReorder={handleReorder}
          />
        )}

        <div className="text-center mt-12">
          <Link
            to="/profile"
            className="text-amber-600 dark:text-amber-400 font-semibold hover:underline"
          >
            Back to Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

const HeaderSection = () => (
  <div className="mb-8">
    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
      Order History
    </h1>
    <p className="text-gray-600 dark:text-gray-300">
      Track and manage all your orders
    </p>
  </div>
);

const StatCard = ({ label, value, color = "gray" }) => {
  const colors = {
    yellow: "text-yellow-600",
    green: "text-green-600",
    amber: "text-amber-600",
    gray: "text-gray-900"
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-2xl font-bold ${colors[color]}`}>{value}</p>
    </div>
  );
};

const FilterTabs = ({ filterStatus, setFilterStatus, orders }) => {
  const counts = {
    all: orders.length,
    pending: orders.filter(o => o.status === "pending").length,
    completed: orders.filter(o => o.status === "completed").length,
    processing: orders.filter(o => o.status === "processing").length
  };

  return (
    <div className="flex gap-2 mb-6">
      {Object.keys(counts).map(key => (
        <button
          key={key}
          onClick={() => setFilterStatus(key)}
          className={`px-4 py-2 rounded ${
            filterStatus === key
              ? "bg-amber-500 text-white"
              : "bg-gray-100"
          }`}
        >
          {key} ({counts[key]})
        </button>
      ))}
    </div>
  );
};

const EmptyOrderState = ({ filterStatus }) => (
  <div className="text-center py-16 bg-white rounded-xl shadow">
    <h3 className="text-xl font-semibold mb-2">No orders found</h3>
    <p className="text-gray-500 mb-4">
      {filterStatus === "all"
        ? "You haven't placed any orders yet."
        : `No ${filterStatus} orders.`}
    </p>
    <Link
      to="/products"
      className="px-6 py-3 bg-amber-500 text-white rounded"
    >
      Start Shopping
    </Link>
  </div>
);

const OrderList = ({
  orders,
  formatDate,
  calculateOrderTotal,
  getOrderStatusColor,
  handleReorder
}) => (
  <div className="space-y-6">
    {orders.map(order => (
      <OrderCard
        key={order.id}
        order={order}
        formatDate={formatDate}
        calculateOrderTotal={calculateOrderTotal}
        getOrderStatusColor={getOrderStatusColor}
        handleReorder={handleReorder}
      />
    ))}
  </div>
);

const OrderCard = ({
  order,
  formatDate,
  calculateOrderTotal,
  getOrderStatusColor,
  handleReorder
}) => (
  <div className="bg-white rounded-xl shadow p-6">
    <div className="flex justify-between mb-4">
      <h3 className="font-bold">Order #{order.id.slice(0, 8)}</h3>
      <span className={getOrderStatusColor(order.status)}>
        {order.status}
      </span>
    </div>
    <p className="text-sm text-gray-500">
      {formatDate(order.orderDate)}
    </p>
    <p className="font-semibold mt-2">
      Rs {calculateOrderTotal(order).toLocaleString("en-PK")}
    </p>
    <button
      onClick={handleReorder}
      className="mt-4 px-4 py-2 bg-amber-500 text-white rounded"
    >
      Reorder
    </button>
  </div>
);

export default OrderHistoryUI;

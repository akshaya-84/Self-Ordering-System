import React, { createContext, useState, useEffect } from "react";

export const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [acceptedOrders, setAcceptedOrders] = useState([]); // Ensure state is declared

  const addOrder = (newOrder) => {
    setOrders((prevOrders) => [...prevOrders, newOrder]);
    console.log("Order added:", newOrder);
    console.log("Updated orders:", orders);
  };

  // Log updates for debugging
  useEffect(() => {
    console.log("Current orders state:", orders);
  }, [orders]);

  const acceptOrder = (orderId) => {
    setOrders((prevOrders) => {
      const orderToAccept = prevOrders.find((order) => order.id === orderId);
      if (orderToAccept) {
        setAcceptedOrders((prevAccepted) => [...prevAccepted, orderToAccept]);
      }
      return prevOrders.filter((order) => order.id !== orderId);
    });
  };

  const rejectOrder = (orderId) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: "Rejected" } : order
      )
    );
  };

  useEffect(() => {
    console.log("Accepted Orders:", acceptedOrders);
  }, [acceptedOrders]);

  return (
    <OrdersContext.Provider
      value={{
        orders,
        acceptedOrders,
        setAcceptedOrders,
        addOrder,
        acceptOrder,
        rejectOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  );
};

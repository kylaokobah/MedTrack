export type OrderItem = {
  id: string;
  name: string;
  quantityOrdered: number;
  quantityReceived: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  vendor: string;
  orderDate: string;
  status: 'Pending' | 'Partially Received' | 'Completed' | 'Delayed';
  items: OrderItem[];
};

export type Package = {
  id: string;
  trackingNumber: string;
  carrier: string;
  receivedDate: string;
  orderId: string;
};

export type SupplyRequest = {
  id: string;
  itemName: string;
  quantity: number;
  requester: string;
  requestDate: string;
  status: 'New' | 'Approved' | 'Ordered' | 'Declined';
};

export type Alert = {
  id: string;
  orderId: string;
  message: string;
  createdAt: string;
  status: 'Open' | 'Resolved';
};

export type RecentActivity = {
    id: string;
    type: 'Order' | 'Package' | 'Request';
    description: string;
    timestamp: string;
    user: string;
}

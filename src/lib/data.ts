import { Order, Package, SupplyRequest, Alert, RecentActivity } from './types';

export const orders: Order[] = [
  {
    id: 'ORD-001',
    orderNumber: 'PO-12345',
    vendor: 'Medline',
    orderDate: '2024-07-15',
    status: 'Partially Received',
    items: [
      { id: 'ITM-001', name: 'Nitrile Gloves (Box of 100)', quantityOrdered: 50, quantityReceived: 25 },
      { id: 'ITM-002', name: 'Surgical Masks (Box of 50)', quantityOrdered: 100, quantityReceived: 100 },
      { id: 'ITM-003', name: 'Alcohol Prep Pads (Box of 200)', quantityOrdered: 30, quantityReceived: 0 },
    ],
  },
  {
    id: 'ORD-002',
    orderNumber: 'PO-12346',
    vendor: 'McKesson',
    orderDate: '2024-07-18',
    status: 'Completed',
    items: [
      { id: 'ITM-004', name: 'Gauze Sponges 4x4 (Pack of 200)', quantityOrdered: 40, quantityReceived: 40 },
      { id: 'ITM-005', name: 'Syringes 10ml (Box of 100)', quantityOrdered: 20, quantityReceived: 20 },
    ],
  },
  {
    id: 'ORD-003',
    orderNumber: 'PO-12347',
    vendor: 'Staples',
    orderDate: '2024-07-20',
    status: 'Pending',
    items: [
      { id: 'ITM-006', name: 'Copy Paper (Case)', quantityOrdered: 10, quantityReceived: 0 },
      { id: 'ITM-007', name: 'Toner Cartridge TN-450', quantityOrdered: 5, quantityReceived: 0 },
    ],
  },
  {
    id: 'ORD-004',
    orderNumber: 'PO-12348',
    vendor: 'Medline',
    orderDate: '2024-06-25',
    status: 'Delayed',
    items: [
      { id: 'ITM-008', name: 'IV Start Kits (Case of 50)', quantityOrdered: 5, quantityReceived: 0 },
    ],
  },
];

export const packages: Package[] = [
    { id: 'PKG-001', trackingNumber: '1Z999AA10123456784', carrier: 'UPS', receivedDate: '2024-07-22', orderId: 'ORD-001' },
    { id: 'PKG-002', trackingNumber: '9405511899561234567890', carrier: 'FedEx', receivedDate: '2024-07-21', orderId: 'ORD-002' },
];

export const supplyRequests: SupplyRequest[] = [
  { id: 'REQ-001', itemName: 'AA Batteries', quantity: 4, requester: 'Jane Doe', requestDate: '2024-07-21', status: 'Approved' },
  { id: 'REQ-002', itemName: 'Stapler', quantity: 1, requester: 'John Smith', requestDate: '2024-07-20', status: 'Ordered' },
  { id: 'REQ-003', itemName: 'Whiteboard Markers', quantity: 2, requester: 'Emily White', requestDate: '2024-07-22', status: 'New' },
  { id: 'REQ-004', itemName: 'Snacks for breakroom', quantity: 10, requester: 'Michael Brown', requestDate: '2024-07-19', status: 'Declined' },
];

export const alerts: Alert[] = [
  { id: 'ALRT-001', orderId: 'ORD-001', message: '25 units of Nitrile Gloves (ITM-001) are missing.', createdAt: '2024-07-22', status: 'Open' },
  { id: 'ALRT-002', orderId: 'ORD-001', message: '30 units of Alcohol Prep Pads (ITM-003) are missing.', createdAt: '2024-07-22', status: 'Open' },
  { id: 'ALRT-003', orderId: 'ORD-004', message: 'Order for IV Start Kits (ORD-004) is delayed by more than 10 days.', createdAt: '2024-07-10', status: 'Resolved' },
];

export const recentActivity: RecentActivity[] = [
    { id: 'ACT-001', type: 'Package', description: 'Logged package 1Z999... for order ORD-001', timestamp: '2024-07-22T10:30:00Z', user: 'Admin' },
    { id: 'ACT-002', type: 'Request', description: 'Submitted request for Whiteboard Markers', timestamp: '2024-07-22T09:15:00Z', user: 'Emily White' },
    { id: 'ACT-003', type: 'Order', description: 'Created new order PO-12347 with Staples', timestamp: '2024-07-20T14:00:00Z', user: 'Admin' },
    { id: 'ACT-004', type: 'Package', description: 'Logged package 94055... for order ORD-002', timestamp: '2024-07-21T11:00:00Z', user: 'Admin' },
]

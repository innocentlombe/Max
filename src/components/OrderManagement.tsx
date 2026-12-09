import React from 'react';
import { Order } from '../types';
import { formatZMW } from '../utils';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

interface OrderManagementProps {
  orders: Order[];
  onUpdateDeliveryStatus: (orderId: string, status: Order['deliveryStatus']) => void;
}

export const OrderManagement: React.FC<OrderManagementProps> = ({
  orders,
  onUpdateDeliveryStatus,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="font-serif text-3xl font-bold text-zinc-100">Order Dispatches & Tracking</h1>
        <p className="text-zinc-400 text-sm">Monitor nationwide delivery across Zambia (Lusaka, Kitwe, Ndola, Livingstone)</p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="font-serif font-bold text-amber-400 text-base">{order.id}</span>
                <span className="px-2.5 py-0.5 bg-amber-500/10 text-amber-400 rounded-full text-[10px] font-bold uppercase">{order.paymentMethod}</span>
              </div>
              <p className="text-xs text-zinc-200">Customer: <strong className="text-zinc-100">{order.customerName}</strong> ({order.customerPhone})</p>
              <p className="text-xs text-zinc-400">Destination: <strong className="text-zinc-300">{order.address}, {order.city}</strong></p>
              <p className="text-xs text-zinc-500">Date: {order.date} • Courier: {order.courier}</p>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="text-left md:text-right">
                <span className="text-xs text-zinc-400 block">Total Amount</span>
                <span className="font-serif font-bold text-lg text-amber-400">{formatZMW(order.totalAmount)}</span>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-zinc-400 uppercase tracking-wider block">Delivery Status:</label>
                <select
                  value={order.deliveryStatus}
                  onChange={(e: any) => onUpdateDeliveryStatus(order.id, e.target.value)}
                  className="bg-zinc-950 border border-zinc-800 text-amber-400 font-semibold text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-amber-500"
                >
                  <option value="Processing">Processing</option>
                  <option value="Dispatched">Dispatched</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

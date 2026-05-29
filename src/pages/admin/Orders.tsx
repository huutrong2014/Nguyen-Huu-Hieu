import React, { useState } from 'react';
import { Eye, Edit } from 'lucide-react';
import { useOrders } from '../../OrderContext';

export function AdminOrders() {
  const { orders, updateOrderStatus } = useOrders();
  const [editingStatus, setEditingStatus] = useState<string | null>(null);

  const handleStatusChange = (id: string, newStatus: any) => {
    updateOrderStatus(id, newStatus);
    setEditingStatus(null);
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed': return <span className="px-2.5 py-1 whitespace-nowrap text-xs font-medium rounded-full border bg-green-100 text-green-800 border-green-200">Hoàn thành</span>;
      case 'processing': return <span className="px-2.5 py-1 whitespace-nowrap text-xs font-medium rounded-full border bg-yellow-100 text-yellow-800 border-yellow-200">Đang xử lý</span>;
      case 'shipped': return <span className="px-2.5 py-1 whitespace-nowrap text-xs font-medium rounded-full border bg-blue-100 text-blue-800 border-blue-200">Đang giao</span>;
      case 'cancelled': return <span className="px-2.5 py-1 whitespace-nowrap text-xs font-medium rounded-full border bg-red-100 text-red-800 border-red-200">Đã hủy</span>;
      default: return <span className="px-2.5 py-1 whitespace-nowrap text-xs font-medium rounded-full border bg-gray-100 text-gray-800 border-gray-200">Chờ xử lý</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Quản lý đơn hàng</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
              <th className="px-6 py-4 font-medium">Mã ĐH</th>
              <th className="px-6 py-4 font-medium">Khách hàng</th>
              <th className="px-6 py-4 font-medium">Ngày đặt</th>
              <th className="px-6 py-4 font-medium">Số SP</th>
              <th className="px-6 py-4 font-medium">Tổng tiền</th>
              <th className="px-6 py-4 font-medium">Trạng thái</th>
              <th className="px-6 py-4 font-medium text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                <td className="px-6 py-4 text-gray-600">
                  <div className="font-medium text-gray-900">{order.customerName}</div>
                  <div className="text-xs">{order.phone}</div>
                </td>
                <td className="px-6 py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                <td className="px-6 py-4 text-gray-600">{order.items.reduce((acc, item) => acc + item.quantity, 0)}</td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total)}
                </td>
                <td className="px-6 py-4 cursor-pointer" onClick={() => setEditingStatus(order.id)}>
                  {editingStatus === order.id ? (
                    <select 
                      autoFocus
                      className="border border-gray-300 rounded px-2 py-1 outline-none focus:ring-1 focus:ring-tea-green"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      onBlur={() => setEditingStatus(null)}
                    >
                      <option value="pending">Chờ xử lý</option>
                      <option value="processing">Đang xử lý</option>
                      <option value="shipped">Đang giao</option>
                      <option value="completed">Hoàn thành</option>
                      <option value="cancelled">Đã hủy</option>
                    </select>
                  ) : (
                    getStatusBadge(order.status)
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-500 hover:text-gray-700 p-1" title="Xem chi tiết"><Eye size={18} /></button>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  Chưa có đơn hàng nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

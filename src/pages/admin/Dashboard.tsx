import React from 'react';
import { ShoppingBag, TrendingUp, Users, DollarSign } from 'lucide-react';
import { useOrders } from '../../OrderContext';
import { useProducts } from '../../ProductContext';

export function AdminDashboard() {
  const { orders } = useOrders();
  const { products } = useProducts();

  const totalRevenue = orders.reduce((acc, order) => acc + (order.status !== 'cancelled' ? order.total : 0), 0);
  const uniqueCustomers = new Set(orders.map(o => o.phone)).size;

  const stats = [
    { title: 'Doanh thu', value: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(totalRevenue), icon: DollarSign, trend: '+0%' },
    { title: 'Đơn hàng mới', value: orders.length.toString(), icon: ShoppingBag, trend: '+0%' },
    { title: 'Sản phẩm', value: products.length.toString(), icon: TrendingUp, trend: '+0%' },
    { title: 'Khách hàng', value: uniqueCustomers.toString(), icon: Users, trend: '+0%' },
  ];

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed': return <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">Hoàn thành</span>;
      case 'processing': return <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200">Đang xử lý</span>;
      case 'shipped': return <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 border border-blue-200">Đang giao</span>;
      case 'cancelled': return <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800 border border-red-200">Đã hủy</span>;
      default: return <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 border border-gray-200">Chờ xử lý</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-tea-green/10 rounded-lg flex items-center justify-center text-tea-green">
                  <Icon size={20} />
                </div>
                <span className="text-sm font-medium text-green-600">{stat.trend}</span>
              </div>
              <h3 className="text-sm text-gray-500 font-medium mb-1">{stat.title}</h3>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Đơn hàng gần đây</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 text-sm text-gray-500">
                <th className="pb-3 font-medium">Mã ĐH</th>
                <th className="pb-3 font-medium">Khách hàng</th>
                <th className="pb-3 font-medium">Ngày đặt</th>
                <th className="pb-3 font-medium">Tổng tiền</th>
                <th className="pb-3 font-medium">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                  <td className="py-4 text-gray-900 font-medium">{order.id}</td>
                  <td className="py-4 text-gray-600">{order.customerName}</td>
                  <td className="py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</td>
                  <td className="py-4 text-gray-900 font-medium">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(order.total)}</td>
                  <td className="py-4">
                    {getStatusBadge(order.status)}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-500">Chưa có đơn hàng nào</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

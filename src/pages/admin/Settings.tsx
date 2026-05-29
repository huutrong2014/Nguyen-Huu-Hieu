import React, { useState, useEffect } from 'react';

export function AdminSettings() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('htv_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return {
      storeName: 'Trà Shan Mộc',
      email: 'export@htvtea.com',
      phone: '+84 123 456 789',
      defaultLang: 'vi'
    };
  });
  
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('htv_settings', JSON.stringify(settings));
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 max-w-2xl">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">Cài đặt hệ thống</h2>
      {savedMessage && (
        <div className="bg-green-50 text-green-700 p-3 rounded mb-6 text-sm border border-green-200">
          Cài đặt đã được lưu thành công.
        </div>
      )}
      <form className="space-y-6" onSubmit={handleSave}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tên cửa hàng</label>
          <input type="text" value={settings.storeName} onChange={(e) => setSettings({...settings, storeName: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 focus:border-tea-green outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email liên hệ</label>
          <input type="email" value={settings.email} onChange={(e) => setSettings({...settings, email: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 focus:border-tea-green outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Số điện thoại</label>
          <input type="tel" value={settings.phone} onChange={(e) => setSettings({...settings, phone: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 focus:border-tea-green outline-none" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ngôn ngữ mặc định</label>
          <select value={settings.defaultLang} onChange={(e) => setSettings({...settings, defaultLang: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 focus:border-tea-green outline-none bg-white">
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
            <option value="zh">中文</option>
          </select>
        </div>
        <div className="pt-4 border-t border-gray-200">
          <button type="submit" className="bg-tea-green text-white px-6 py-2 rounded-md font-medium hover:bg-tea-green/90 transition-colors">
            Lưu thay đổi
          </button>
        </div>
      </form>
    </div>
  );
}

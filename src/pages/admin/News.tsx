import React, { useState } from 'react';
import { useNews } from '../../NewsContext';
import { NewsArticle } from '../../types';
import { Plus, Edit2, Trash2, X, Check } from 'lucide-react';

export function AdminNews() {
  const { news, addNews, updateNews, deleteNews } = useNews();
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState<Partial<NewsArticle> | null>(null);

  const handleAdd = () => {
    setCurrentArticle({
      id: `news-${Date.now()}`,
      slug: `tin-tuc-${Date.now()}`,
      title: { vi: '', en: '', zh: '' },
      summary: { vi: '', en: '', zh: '' },
      content: { vi: '', en: '', zh: '' },
      image: '',
      publishedAt: new Date().toISOString(),
      isPublished: true
    });
    setIsEditing(true);
  };

  const handleEdit = (article: NewsArticle) => {
    setCurrentArticle(JSON.parse(JSON.stringify(article)));
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
      deleteNews(id);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentArticle) return;
    
    const isNew = !news.find(n => n.id === currentArticle.id);
    if (isNew) {
      addNews(currentArticle as NewsArticle);
    } else {
      updateNews(currentArticle as NewsArticle);
    }
    setIsEditing(false);
  };

  const updateNestedVi = (field: keyof NewsArticle, value: string) => {
    if (!currentArticle) return;
    setCurrentArticle({
      ...currentArticle,
      [field]: { ...(currentArticle[field] as any), vi: value, en: value, zh: value }
    });
  };

  if (isEditing && currentArticle) {
    return (
      <div className="bg-gray-50 flex flex-col h-[calc(100vh-8rem)] -m-8">
        <div className="bg-white border-b border-gray-200 p-6 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-900 border border-gray-200 rounded p-1">
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-900">
              {news.find(n => n.id === currentArticle.id) ? 'Chỉnh sửa Tin tức' : 'Thêm Tin tức mới'}
            </h2>
          </div>
          <button onClick={handleSave} className="bg-tea-green text-white px-6 py-2 rounded font-medium hover:bg-tea-green/90 transition-colors flex items-center gap-2">
            <Check size={18} /> Lưu Bài viết
          </button>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề (VI) *</label>
                <input required type="text" value={currentArticle.title?.vi || ''} onChange={(e) => updateNestedVi('title', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Đường dẫn (Slug) *</label>
                <input required type="text" value={currentArticle.slug || ''} onChange={(e) => setCurrentArticle({...currentArticle, slug: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả tóm tắt (VI) *</label>
                <textarea required rows={3} value={currentArticle.summary?.vi || ''} onChange={(e) => updateNestedVi('summary', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nội dung (VI) *</label>
                <textarea required rows={10} value={currentArticle.content?.vi || ''} onChange={(e) => updateNestedVi('content', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL Hình ảnh</label>
                <input type="url" value={currentArticle.image || ''} onChange={(e) => setCurrentArticle({...currentArticle, image: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="https://" />
                {currentArticle.image && (
                  <div className="mt-2 text-sm text-gray-500">
                     <img src={currentArticle.image || undefined} alt="Preview" className="h-32 object-cover rounded shadow" />
                  </div>
                )}
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={currentArticle.isPublished || false} onChange={e => setCurrentArticle({...currentArticle, isPublished: e.target.checked})} className="w-5 h-5 text-tea-green rounded focus:ring-tea-green/50" />
                  <div>
                    <span className="block text-sm font-medium text-gray-900">Xuất bản</span>
                    <span className="block text-xs text-gray-500">Hiển thị trên trang web</span>
                  </div>
                </label>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Quản lý Tin tức</h2>
        <button onClick={handleAdd} className="bg-tea-green hover:bg-tea-green/90 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 text-sm transition-colors">
          <Plus size={16} /> Thêm bài viết
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm">
              <th className="px-6 py-4 font-medium">Tiêu đề</th>
              <th className="px-6 py-4 font-medium">Ngày đăng</th>
              <th className="px-6 py-4 font-medium">Trạng thái</th>
              <th className="px-6 py-4 font-medium text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {news.map((article) => (
              <tr key={article.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <img src={article.image || 'https://via.placeholder.com/150'} alt="" className="w-12 h-12 rounded border border-gray-200 object-cover shrink-0" />
                  <p className="font-medium text-gray-900 line-clamp-2" title={article.title.vi}>{article.title.vi}</p>
                </td>
                <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                   {new Date(article.publishedAt).toLocaleDateString('vi-VN')}
                </td>
                <td className="px-6 py-4 text-gray-900 whitespace-nowrap">
                  {article.isPublished ? (
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">Đã đăng</span>
                  ) : (
                    <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 border border-gray-200">Nháp</span>
                  )}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <button onClick={() => handleEdit(article)} className="text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50 mr-1 transition-colors" title="Chỉnh sửa"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(article.id)} className="text-red-600 hover:text-red-800 p-2 rounded hover:bg-red-50 transition-colors" title="Xóa"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
            {news.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                  Chưa có bài viết nào. Hãy thêm bài viết mới.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

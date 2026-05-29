import React, { useState } from 'react';
import { useProducts } from '../../ProductContext';
import { Product } from '../../types';
import { Plus, Edit2, Trash2, X, Image as ImageIcon, Check, Info } from 'lucide-react';

export function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);
  const [activeTab, setActiveTab] = useState<'basic' | 'content' | 'images'>('basic');

  const handleAdd = () => {
    setCurrentProduct({
      id: `p${Date.now()}`,
      slug: `product-${Date.now()}`,
      type: 'green',
      category: 'TraXanh',
      form: 'loose',
      name: { vi: '', en: '', zh: '' },
      shortDescription: { vi: '', en: '', zh: '' },
      price: 0,
      unit: 'gói',
      weight: 100,
      origin: 'Hà Giang, Việt Nam',
      flavorNotes: { vi: [], en: [], zh: [] },
      brewingGuide: { vi: '', en: '', zh: '' },
      storageGuide: { vi: '', en: '', zh: '' },
      images: [''],
      tags: [],
      isFeatured: false,
      isWholesaleAvailable: true,
      isExportAvailable: true
    });
    setIsEditing(true);
    setActiveTab('basic');
  };

  const handleEdit = (p: Product) => {
    setCurrentProduct(JSON.parse(JSON.stringify(p))); // deep copy to avoid state mutation
    setIsEditing(true);
    setActiveTab('basic');
  };

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      deleteProduct(id);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct) return;
    
    // Clean up empty images
    const productToSave = { ...currentProduct };
    productToSave.images = productToSave.images?.filter(url => url.trim() !== '') || [];
    if (productToSave.images.length === 0) {
      productToSave.images = ['https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=800'];
    }

    const isNew = !products.find(p => p.id === productToSave.id);
    if (isNew) {
      addProduct(productToSave as Product);
    } else {
      updateProduct(productToSave as Product);
    }
    setIsEditing(false);
  };

  const updateNestedVi = (field: keyof Product, value: string) => {
    if (!currentProduct) return;
    setCurrentProduct({
      ...currentProduct,
      [field]: { ...(currentProduct[field] as any), vi: value, en: value, zh: value }
    });
  };

  const updateFlavorNotes = (value: string) => {
    if (!currentProduct) return;
    const notes = value.split(',').map(n => n.trim()).filter(n => n !== '');
    setCurrentProduct({
      ...currentProduct,
      flavorNotes: { vi: notes, en: notes, zh: notes }
    });
  };

  const updateImage = (index: number, value: string) => {
    if (!currentProduct || !currentProduct.images) return;
    const newImages = [...currentProduct.images];
    newImages[index] = value;
    setCurrentProduct({ ...currentProduct, images: newImages });
  };

  const addImageField = () => {
    if (!currentProduct || !currentProduct.images) return;
    setCurrentProduct({ ...currentProduct, images: [...currentProduct.images, ''] });
  };

  const removeImageField = (index: number) => {
    if (!currentProduct || !currentProduct.images) return;
    const newImages = [...currentProduct.images];
    newImages.splice(index, 1);
    setCurrentProduct({ ...currentProduct, images: newImages });
  };

  if (isEditing && currentProduct) {
    return (
      <div className="bg-gray-50 flex flex-col h-[calc(100vh-8rem)] -m-8">
        <div className="bg-white border-b border-gray-200 p-6 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-900 border border-gray-200 rounded p-1">
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-900">
              {products.find(p => p.id === currentProduct.id) ? 'Chỉnh sửa Sản phẩm' : 'Thêm Sản phẩm mới'}
            </h2>
          </div>
          <button onClick={handleSave} className="bg-tea-green text-white px-6 py-2 rounded font-medium hover:bg-tea-green/90 transition-colors flex items-center gap-2">
            <Check size={18} /> Lưu Sản phẩm
          </button>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-4xl mx-auto">
            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-8">
              <button 
                onClick={() => setActiveTab('basic')}
                className={`pb-4 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'basic' ? 'border-tea-green text-tea-green' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                Thông tin Cơ bản
              </button>
              <button 
                onClick={() => setActiveTab('content')}
                className={`pb-4 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'content' ? 'border-tea-green text-tea-green' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                Nội dung & Hướng dẫn
              </button>
              <button 
                onClick={() => setActiveTab('images')}
                className={`pb-4 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'images' ? 'border-tea-green text-tea-green' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
              >
                Hình ảnh & Trạng thái
              </button>
            </div>

            <form id="productForm" onSubmit={handleSave} className="space-y-8">
              {activeTab === 'basic' && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm *</label>
                      <input required type="text" value={currentProduct.name?.vi || ''} onChange={(e) => updateNestedVi('name', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="VD: Phổ nhĩ sống Tây Côn Lĩnh" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Slug (Đường dẫn tĩnh) *</label>
                      <input required type="text" value={currentProduct.slug || ''} onChange={(e) => setCurrentProduct({...currentProduct, slug: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="VD: pho-nhi-song-tay-con-linh" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Giá bán (VNĐ) *</label>
                      <input required type="number" min="0" value={currentProduct.price || 0} onChange={(e) => setCurrentProduct({...currentProduct, price: parseInt(e.target.value)})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Trọng lượng (g) *</label>
                        <input required type="number" min="0" value={currentProduct.weight || 0} onChange={(e) => setCurrentProduct({...currentProduct, weight: parseInt(e.target.value)})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Đơn vị</label>
                        <input required type="text" value={currentProduct.unit || ''} onChange={(e) => setCurrentProduct({...currentProduct, unit: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Dạng trà</label>
                      <select value={currentProduct.form} onChange={(e) => setCurrentProduct({...currentProduct, form: e.target.value as any})} className="w-full border border-gray-300 bg-white rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none">
                        <option value="cake">Trà Bánh ép</option>
                        <option value="loose">Trà Rời</option>
                        <option value="box">Hộp/Combo quà tặng</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Loại trà (Category)</label>
                      <select value={currentProduct.type} onChange={(e) => setCurrentProduct({...currentProduct, type: e.target.value as any})} className="w-full border border-gray-300 bg-white rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none">
                        <option value="fermented">Trà Lên Men</option>
                        <option value="green">Trà Shan Xanh</option>
                        <option value="black">Hồng Trà</option>
                        <option value="white">Bạch Trà</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Năm thu hái</label>
                      <input type="number" value={currentProduct.harvestYear || ''} onChange={(e) => setCurrentProduct({...currentProduct, harvestYear: parseInt(e.target.value) || undefined})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="VD: 2022" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Xuất xứ</label>
                      <input type="text" value={currentProduct.origin || ''} onChange={(e) => setCurrentProduct({...currentProduct, origin: e.target.value})} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'content' && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả ngắn gọn (Short Description)</label>
                    <textarea rows={3} value={currentProduct.shortDescription?.vi || ''} onChange={(e) => updateNestedVi('shortDescription', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="Mô tả tóm tắt sản phẩm để hiển thị trên thẻ sản phẩm..."></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hương vị chính (Cách nhau bởi dấu phẩy)</label>
                    <input type="text" value={currentProduct.flavorNotes?.vi?.join(', ') || ''} onChange={(e) => updateFlavorNotes(e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="VD: Mộc nhĩ, Gỗ sồi, Hậu ngọt sâu..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hướng dẫn pha trà</label>
                    <textarea rows={4} value={currentProduct.brewingGuide?.vi || ''} onChange={(e) => updateNestedVi('brewingGuide', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="VD: Nhiệt độ nước 95°C, tỷ lệ 5g trà / 150ml nước, thời gian hãm 20 giây..."></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hướng dẫn bảo quản</label>
                    <textarea rows={3} value={currentProduct.storageGuide?.vi || ''} onChange={(e) => updateNestedVi('storageGuide', e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" placeholder="VD: Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp..."></textarea>
                  </div>
                </div>
              )}

              {activeTab === 'images' && (
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2"><ImageIcon size={16}/> Quản lý hình ảnh</h3>
                    <div className="space-y-3 mb-4">
                      {currentProduct.images?.map((url, idx) => (
                        <div key={idx} className="flex gap-3">
                          <input 
                            type="url" 
                            value={url} 
                            onChange={(e) => updateImage(idx, e.target.value)} 
                            className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-tea-green/50 outline-none" 
                            placeholder="https://example.com/image.jpg"
                          />
                          {currentProduct.images!.length > 1 && (
                            <button type="button" onClick={() => removeImageField(idx)} className="px-3 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-colors">
                              Xóa
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <button type="button" onClick={addImageField} className="text-sm text-tea-green font-medium hover:underline flex items-center gap-1">
                      <Plus size={16} /> Thêm ảnh khác
                    </button>

                    {currentProduct.images && currentProduct.images[0] && (
                      <div className="mt-6">
                        <p className="text-sm text-gray-500 mb-2">Ảnh xem trước (Hình đầu tiên)</p>
                        <img src={currentProduct.images[0] || undefined} alt="Preview" className="w-32 h-32 object-cover border border-gray-200 rounded-lg shadow-sm" />
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2"><Info size={16}/> Trạng thái & Hiển thị</h3>
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={currentProduct.isFeatured || false} onChange={e => setCurrentProduct({...currentProduct, isFeatured: e.target.checked})} className="w-5 h-5 text-tea-green rounded focus:ring-tea-green/50" />
                        <div>
                          <span className="block text-sm font-medium text-gray-900">Sản phẩm nổi bật</span>
                          <span className="block text-xs text-gray-500">Hiển thị ở trang chủ</span>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={currentProduct.isWholesaleAvailable || false} onChange={e => setCurrentProduct({...currentProduct, isWholesaleAvailable: e.target.checked})} className="w-5 h-5 text-tea-green rounded focus:ring-tea-green/50" />
                        <div>
                          <span className="block text-sm font-medium text-gray-900">Bán sỉ</span>
                          <span className="block text-xs text-gray-500">Phù hợp bán buôn số lượng lớn</span>
                        </div>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={currentProduct.isExportAvailable || false} onChange={e => setCurrentProduct({...currentProduct, isExportAvailable: e.target.checked})} className="w-5 h-5 text-tea-green rounded focus:ring-tea-green/50" />
                        <div>
                          <span className="block text-sm font-medium text-gray-900">Sẵn sàng xuất khẩu</span>
                          <span className="block text-xs text-gray-500">Có đầy đủ giấy tờ hải quan</span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-900">Danh sách sản phẩm</h2>
        <button onClick={handleAdd} className="bg-tea-green hover:bg-tea-green/90 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 text-sm transition-colors">
          <Plus size={16} /> Thêm sản phẩm
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500">
              <th className="px-6 py-4 font-medium">Sản phẩm</th>
              <th className="px-6 py-4 font-medium">Danh mục</th>
              <th className="px-6 py-4 font-medium">Giá</th>
              <th className="px-6 py-4 font-medium text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {products.map((product) => (
              <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3 w-1/2">
                  <img src={product.images?.[0] || 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=150'} alt="" className="w-12 h-12 rounded border border-gray-200 object-cover shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900 line-clamp-1" title={product.name.vi}>{product.name.vi}</p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {product.form === 'cake' ? 'Trà Bánh ép' : product.form === 'loose' ? 'Trà Rời' : 'Hộp/Combo'} • {product.weight}g
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600 font-medium">
                  {product.type === 'fermented' ? 'Trà Lên Men' : product.type === 'green' ? 'Trà Xanh' : product.type === 'black' ? 'Hồng Trà' : 'Khác'}
                  {product.isFeatured && <span className="ml-2 px-2 py-0.5 text-[10px] bg-yellow-100 text-yellow-800 rounded uppercase tracking-wider font-bold">Nổi bật</span>}
                </td>
                <td className="px-6 py-4 text-gray-900 font-medium whitespace-nowrap">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                </td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  <button onClick={() => handleEdit(product)} className="text-blue-600 hover:text-blue-800 p-2 rounded hover:bg-blue-50 mr-1 transition-colors" title="Chỉnh sửa"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-800 p-2 rounded hover:bg-red-50 transition-colors" title="Xóa"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                  Chưa có sản phẩm nào. Hãy thêm sản phẩm mới.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

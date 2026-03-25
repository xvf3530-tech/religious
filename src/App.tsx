import allItems from "./all_items.json";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Search, Star, Clock, Info, ChevronRight, ArrowRight, ShoppingBag, Plus, Minus, X, MessageCircle } from "lucide-react";

// --- Mock Data ---
const MENU_DATA = {
  restaurant: {
    name: "المملكة للتوكيلات التجارية",
    slogan: "خدمة العملاء: 01551156838",
    cover: "https://admin.menusbee.com/storage/menu_260/md/a51262cf-d3e5-48d3-b6e8-bcc532fb1c7f.jpg",
    logo: "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400' width='400' height='400'%3E%3Crect width='400' height='400' fill='white' /%3E%3Cg stroke-width='14' stroke-linecap='round' stroke-linejoin='round' fill='none'%3E%3Cpath d='M 145, 90 L 245, 90' stroke='%232b6191' /%3E%3Cpath d='M 295, 50 L 275, 50 L 275, 150 L 295, 150' stroke='%232b6191' /%3E%3Cpath d='M 105, 50 L 125, 50 L 125, 150 L 105, 150' stroke='%232b6191' /%3E%3Cpath d='M 145, 150 L 245, 150' stroke='%232b6191' /%3E%3Cpath d='M 125, 150 L 145, 150' stroke='%232b6191' /%3E%3Cpath d='M 245, 150 L 275, 150' stroke='%232b6191' /%3E%3Cpath d='M 145, 90 L 145, 150' stroke='%232b6191' /%3E%3Cpath d='M 245, 90 L 245, 150' stroke='%232b6191' /%3E%3Ccircle cx='195' cy='120' r='15' fill='%23e63946' stroke='none' /%3E%3Cpath d='M 125, 200 L 275, 200' stroke='%232b6191' /%3E%3Cpath d='M 125, 250 L 275, 250' stroke='%232b6191' /%3E%3Cpath d='M 125, 300 L 275, 300' stroke='%232b6191' /%3E%3Cpath d='M 125, 200 L 125, 300' stroke='%232b6191' /%3E%3Cpath d='M 275, 200 L 275, 300' stroke='%232b6191' /%3E%3Cpath d='M 175, 200 L 175, 300' stroke='%232b6191' /%3E%3Cpath d='M 225, 200 L 225, 300' stroke='%232b6191' /%3E%3Cpath d='M 100, 350 L 300, 350' stroke='%23e63946' stroke-width='20' /%3E%3C/g%3E%3C/svg%3E",
    rating: 4.8,
    reviews: 120,
    deliveryTime: "30-45 دقيقة"
  },
  categories: [
    { id: "2199", name: "قسم العصائر 🧃", image: allItems.find(i => i.categoryId === "2199")?.image },
    { id: "2198", name: "قسم الآلبان 🥛", image: allItems.find(i => i.categoryId === "2198")?.image },
    { id: "2201", name: "الزيوت والسمنة 🛢️", image: allItems.find(i => i.categoryId === "2201")?.image },
    { id: "2200", name: "المواد التموينية 🍚", image: allItems.find(i => i.categoryId === "2200")?.image },
    { id: "2203", name: "قسم الآجبان 🧀", image: allItems.find(i => i.categoryId === "2203")?.image },
    { id: "2202", name: "قسم المعلبات 🥫", image: allItems.find(i => i.categoryId === "2202")?.image },
    { id: "2205", name: "المشروبات الساخنة ☕", image: allItems.find(i => i.categoryId === "2205")?.image },
    { id: "2204", name: "المشروبات الباردة 🥤", image: allItems.find(i => i.categoryId === "2204")?.image },
    { id: "2207", name: "قسم البودر 🥄", image: allItems.find(i => i.categoryId === "2207")?.image },
    { id: "2206", name: "قسم الحلوي 🍫", image: allItems.find(i => i.categoryId === "2206")?.image },
    { id: "2209", name: "قسم الورقيات 🧻", image: allItems.find(i => i.categoryId === "2209")?.image },
    { id: "2208", name: "قسم المنظفات 🧴", image: allItems.find(i => i.categoryId === "2208")?.image }
  ],
  items: allItems
};


const MenuItem: React.FC<{ item: any, quantity: number, onAdd: () => void, onRemove: () => void }> = ({ item, quantity, onAdd, onRemove }) => {
  return (
    <div className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
      <div className="w-24 h-24 shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl shadow-sm" />
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-gray-900 leading-tight">{item.name}</h3>
          {item.description && <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>}
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="font-bold text-[#6db535] text-lg">{item.price} ج.م</span>
          {quantity > 0 ? (
            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-2 py-1 shadow-sm">
              <button onClick={onRemove} className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:text-[#6db535] transition-colors">
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-bold text-gray-800 w-4 text-center">{quantity}</span>
              <button onClick={onAdd} className="w-8 h-8 flex items-center justify-center bg-[#6db535] rounded-full text-white hover:bg-[#5a962c] transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={onAdd} className="flex items-center gap-1 bg-green-50 text-[#6db535] px-4 py-2 rounded-full font-bold text-sm hover:bg-green-100 transition-colors">
              <Plus className="w-4 h-4" />
              إضافة
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [checkoutStep, setCheckoutStep] = useState<1 | 2>(1);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderNotes, setOrderNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "vodafone">("cash");

  useEffect(() => {
    if (!isCartOpen) {
      setTimeout(() => setCheckoutStep(1), 300);
    }
  }, [isCartOpen]);

  const addToCart = (id: number) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id]--;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const getQuantity = (id: number) => cart[id] || 0;
  
  let cartCount = 0;
  let cartTotal = 0;
  for (const [id, qty] of Object.entries(cart)) {
    cartCount += Number(qty);
    const item = MENU_DATA.items.find(i => i.id === parseInt(id));
    if (item) {
      cartTotal += Number(item.price) * Number(qty);
    }
  }

  const filteredItems = MENU_DATA.items.filter(item => 
    item.name.includes(searchQuery) || item.desc.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-right" dir="rtl">
      {/* Top Bar */}
      <div className="bg-[#6db535] text-white text-center py-2 text-sm font-bold">
        المملكة ... ثقتكم هدفنا 👌
      </div>
      {/* Header */}

      <header className="bg-white sticky top-0 z-40 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <button className="text-green-600">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          <div className="h-10 flex items-center justify-center">
            <div className="text-green-600 font-bold text-xl border-2 border-green-600 px-3 py-1 rounded-lg flex items-center gap-1">
              المملكة
              <span className="text-[10px] leading-none block">للتوكيلات التجارية</span>
            </div>
          </div>
          <div className="flex items-center gap-4 text-green-600">
            <button onClick={() => {
              const searchPrompt = prompt("ابحث عن منتج:");
              if (searchPrompt) setSearchQuery(searchPrompt);
            }}>
              <Search className="w-6 h-6" />
            </button>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>
            </button>
          </div>
        </div>
      </header>

      {/* Cover Image & Info */}
      {!selectedCategory && !searchQuery && (
        <div className="w-full bg-white pb-4 shadow-sm mb-2">
          <img 
            src={MENU_DATA.restaurant.cover} 
            alt="Cover" 
            className="w-full h-auto object-cover"
          />
          <div className="px-4 pt-4">
            <div className="bg-green-50 rounded-2xl p-4 border border-green-100 flex flex-col gap-2 text-sm text-green-800">
              <div className="flex items-start gap-2">
                <span className="text-lg">📍</span>
                <div>
                  <p className="font-bold">العاصمة الادارية r3 ممشي D6</p>
                  <p>عمارة 7 محل 4</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">📞</span>
                <p className="font-bold" dir="ltr">0155 115 6838</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu Content */}
      <main className="px-4 py-6 space-y-8 pb-32">
        {searchQuery ? (
          // Search Results
          <div>
            <h2 className="text-lg font-bold mb-4 text-gray-800">نتائج البحث ({filteredItems.length})</h2>
            <div className="space-y-4">
              {filteredItems.map(item => (
                <MenuItem 
                  key={item.id} 
                  item={item} 
                  quantity={getQuantity(item.id)}
                  onAdd={() => addToCart(item.id)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
              {filteredItems.length === 0 && (
                <div className="text-center py-10 text-gray-500">
                  لا توجد نتائج مطابقة لبحثك
                </div>
              )}
            </div>
          </div>
        ) : selectedCategory ? (
          // Category Products View
          <div>
            <div className="flex items-center gap-3 mb-6">
              <button 
                onClick={() => setSelectedCategory(null)}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-sm text-gray-600 hover:text-orange-600 transition-colors border border-gray-100"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <h2 className="text-xl font-bold text-gray-900">
                {MENU_DATA.categories.find(c => c.id === selectedCategory)?.name}
              </h2>
            </div>
            <div className="space-y-4">
              {MENU_DATA.items.filter(i => i.categoryId === selectedCategory).map(item => (
                <MenuItem 
                  key={item.id} 
                  item={item} 
                  quantity={getQuantity(item.id)}
                  onAdd={() => addToCart(item.id)}
                  onRemove={() => removeFromCart(item.id)}
                />
              ))}
            </div>
          </div>
        ) : (
          // Categories Grid View
          <div className="grid grid-cols-2 gap-4">
            {MENU_DATA.categories.map(cat => {
              // Extract emoji from name if present
              const nameParts = cat.name.split(" ");
              const emoji = nameParts[nameParts.length - 1];
              const nameWithoutEmoji = nameParts.slice(0, -1).join(" ");
              
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-gray-100 flex flex-col"
                >
                  <div className="aspect-square w-full bg-white p-2 flex items-center justify-center">
                    {cat.image ? (
                      <img src={cat.image} alt={cat.name} className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                        لا توجد صورة
                      </div>
                    )}
                  </div>
                  <div className="p-3 text-center w-full flex items-center justify-center gap-2">
                    {emoji && <span className="text-lg">{emoji}</span>}
                    <h3 className="font-bold text-[#6db535] text-sm">{nameWithoutEmoji || cat.name}</h3>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>
      {/* Floating Cart Button */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 z-30 bg-gradient-to-t from-white via-white to-transparent pt-12 pb-6 pointer-events-none">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button onClick={() => setIsCartOpen(true)} className="w-full bg-orange-500 text-white rounded-2xl p-4 flex items-center justify-between shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition-all transform hover:scale-[1.02] active:scale-[0.98]">
              <div className="flex items-center gap-3">
                <div className="bg-white text-orange-600 w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm">
                  {cartCount}
                </div>
                <span className="font-bold text-lg">عرض السلة</span>
              </div>
              <span className="font-bold text-xl">{cartTotal} ج.م</span>
            </button>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-10">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
              {checkoutStep === 1 ? (
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#6db535]" />
                  سلة المشتريات
                </h2>
              ) : (
                <div className="flex items-center gap-2">
                  <button onClick={() => setCheckoutStep(1)} className="text-gray-600 hover:text-gray-900">
                    <ArrowRight className="w-6 h-6" />
                  </button>
                  <h2 className="text-xl font-bold text-[#6db535] flex items-center gap-2">
                    تفاصيل الطلب
                  </h2>
                </div>
              )}
              <div className="flex items-center gap-3">
                {checkoutStep === 2 && (
                  <span className="text-sm text-gray-500">الخطوة 2 من 2</span>
                )}
                <button onClick={() => setIsCartOpen(false)} className="w-8 h-8 flex items-center justify-center bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="p-5 overflow-y-auto flex-1 space-y-4">
              {checkoutStep === 1 ? (
                <>
                  {cartCount === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                      <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                      السلة فارغة
                    </div>
                  ) : (
                    Object.entries(cart).map(([id, qty]: [string, number]) => {
                      const item = MENU_DATA.items.find(i => i.id === parseInt(id));
                      if (!item) return null;
                      return (
                        <div key={id} className="flex gap-4 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                          <div className="w-20 h-20 shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl shadow-sm" />
                          </div>
                          <div className="flex-1 flex flex-col justify-between">
                            <h3 className="font-bold text-gray-900 text-sm leading-tight">{item.name}</h3>
                            <div className="flex items-center justify-between mt-2">
                              <span className="font-bold text-[#6db535]">{item.price * qty} ج.م</span>
                              <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-1 py-1">
                                <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 hover:text-[#6db535]">
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-bold text-sm w-4 text-center text-gray-800">{qty}</span>
                                <button onClick={() => addToCart(item.id)} className="w-6 h-6 flex items-center justify-center bg-[#6db535] rounded-full text-white hover:bg-[#5a962c]">
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </>
              ) : (
                <div className="space-y-5">
                  <div>
                    <label className="block text-[#6db535] font-bold mb-2">الاسم *</label>
                    <input 
                      type="text" 
                      placeholder="أدخل الاسم" 
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#6db535] focus:ring-1 focus:ring-[#6db535]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#6db535] font-bold mb-2">الهاتف *</label>
                    <input 
                      type="tel" 
                      placeholder="أدخل الهاتف" 
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#6db535] focus:ring-1 focus:ring-[#6db535]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#6db535] font-bold mb-2">نوع الطلب *</label>
                    <div className="w-full border border-gray-200 rounded-xl p-3 text-center font-bold bg-gray-50">
                      التوصيل
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[#6db535] font-bold mb-2">طريقة الدفع</label>
                    <div className="space-y-3">
                      <label className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === "cash" ? "border-[#6db535] bg-green-50/30" : "border-gray-200"}`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment" 
                            value="cash" 
                            checked={paymentMethod === "cash"}
                            onChange={() => setPaymentMethod("cash")}
                            className="w-4 h-4 text-[#6db535] focus:ring-[#6db535]"
                          />
                          <span className="font-bold">نقداً عند الاستلام</span>
                        </div>
                        <span className="text-2xl">💰</span>
                      </label>
                      <label className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${paymentMethod === "vodafone" ? "border-[#6db535] bg-green-50/30" : "border-gray-200"}`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment" 
                            value="vodafone" 
                            checked={paymentMethod === "vodafone"}
                            onChange={() => setPaymentMethod("vodafone")}
                            className="w-4 h-4 text-[#6db535] focus:ring-[#6db535]"
                          />
                          <span className="font-bold">فودافون كاش</span>
                        </div>
                        <div className="w-8 h-8 flex flex-col items-center justify-center">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Vodafone_icon.svg/512px-Vodafone_icon.svg.png" alt="Vodafone" className="w-6 h-6 object-contain" />
                        </div>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-[#6db535] font-bold mb-2">ملاحظة</label>
                    <textarea 
                      placeholder="أضف ملاحظة" 
                      rows={3}
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:border-[#6db535] focus:ring-1 focus:ring-[#6db535] resize-none"
                    ></textarea>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">المجموع الفرعي</span>
                      <span className="font-bold">{cartTotal.toFixed(2)} جنيـة</span>
                    </div>
                    <div className="h-px bg-green-600 w-full"></div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#6db535] font-bold">المجموع الكلي</span>
                      <span className="font-bold text-[#6db535] text-lg">{cartTotal.toFixed(2)} جنيـة</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {cartCount > 0 && (
              <div className="p-5 bg-white border-t border-gray-100">
                {checkoutStep === 1 ? (
                  <>
                    <div className="flex justify-between items-center mb-4 text-lg">
                      <span className="text-gray-600 font-medium">الإجمالي</span>
                      <span className="font-bold text-2xl text-gray-900">{cartTotal} ج.م</span>
                    </div>
                    <button 
                      onClick={() => setCheckoutStep(2)}
                      className="w-full bg-[#6db535] text-white rounded-2xl p-4 flex items-center justify-center gap-2 shadow-xl shadow-[#6db535]/30 hover:bg-[#5a962c] transition-all font-bold text-lg"
                    >
                      متابعة الطلب
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => {
                      if (!customerName || !customerPhone) {
                        alert("يرجى إدخال الاسم ورقم الهاتف");
                        return;
                      }
                      
                      let text = "مرحباً، أود طلب:\n\n";
                      text += "تفاصيل العميل:\n";
                      text += `- الاسم: ${customerName}\n`;
                      text += `- الهاتف: ${customerPhone}\n`;
                      text += `- طريقة الدفع: ${paymentMethod === "cash" ? "نقداً عند الاستلام" : "فودافون كاش"}\n`;
                      if (orderNotes) {
                        text += `- ملاحظات: ${orderNotes}\n`;
                      }
                      
                      text += "\nالطلبات:\n";
                      Object.entries(cart).forEach(([id, qty]: [string, number]) => {
                        const item = MENU_DATA.items.find(i => i.id === parseInt(id));
                        if (item) {
                          text += `- ${item.name} (الكمية: ${qty}) = ${item.price * qty} ج.م\n`;
                        }
                      });
                      
                      text += "\nالإجمالي: " + cartTotal + " ج.م";
                      window.open(`https://wa.me/201551156838?text=${encodeURIComponent(text)}`, "_blank");
                    }}
                    className="w-full bg-[#25D366] text-white rounded-2xl p-4 flex items-center justify-center gap-2 shadow-xl shadow-[#25D366]/30 hover:bg-[#128C7E] transition-all font-bold text-lg"
                  >
                    <MessageCircle className="w-6 h-6" />
                    إرسال الطلب عبر واتساب
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
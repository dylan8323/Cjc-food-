import React, { useState } from 'react';
import { MenuItem, CartItem, CustomizationOption } from '../../types';
import { X, Plus, Minus, Flame, HeartPulse, Check, ShoppingBag } from 'lucide-react';

interface CustomizeItemModalProps {
  item: MenuItem;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const CustomizeItemModal: React.FC<CustomizeItemModalProps> = ({ item, onClose, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Track selected options per group
  const [selectedOptionsMap, setSelectedOptionsMap] = useState<Record<string, CustomizationOption>>(() => {
    const initialMap: Record<string, CustomizationOption> = {};
    if (item.customizationGroups) {
      item.customizationGroups.forEach((group) => {
        if (group.options.length > 0) {
          initialMap[group.id] = group.options[0]; // default to first option
        }
      });
    }
    return initialMap;
  });

  // Calculate extra price
  const extraPrice = (Object.values(selectedOptionsMap) as CustomizationOption[]).reduce(
    (sum, opt) => sum + (opt ? opt.price : 0),
    0
  );
  const unitPrice = item.price + extraPrice;
  const totalPrice = unitPrice * quantity;

  const handleOptionSelect = (groupId: string, option: CustomizationOption) => {
    setSelectedOptionsMap((prev) => ({
      ...prev,
      [groupId]: option,
    }));
  };

  const handleAdd = () => {
    const selectedOptionsList = Object.entries(selectedOptionsMap).map(([groupId, opt]) => {
      const optionObj = opt as CustomizationOption;
      const group = item.customizationGroups?.find((g) => g.id === groupId);
      return {
        groupTitle: group ? group.title : 'Option',
        optionName: optionObj.name,
        price: optionObj.price,
      };
    });

    const cartItem: CartItem = {
      cartItemId: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      menuItem: item,
      selectedOptions: selectedOptionsList,
      specialInstructions: specialInstructions.trim() || undefined,
      quantity,
      totalPrice,
    };

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/80 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto text-white shadow-2xl flex flex-col justify-between">
        {/* Header & Image */}
        <div>
          <div className="relative h-48 w-full bg-slate-950">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/40" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/80 hover:bg-slate-800 text-slate-300 flex items-center justify-center backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex flex-wrap gap-1.5 mb-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-950/90 text-sky-300 border border-sky-600/50 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-xl font-bold text-white drop-shadow-sm">{item.name}</h2>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>

            {item.calories && (
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800/80">
                <HeartPulse className="w-4 h-4 text-rose-400" />
                <span>Est. Calories: {item.calories} kcal</span>
              </div>
            )}

            {/* Customization Groups */}
            {item.customizationGroups && item.customizationGroups.length > 0 && (
              <div className="space-y-5">
                {item.customizationGroups.map((group) => (
                  <div key={group.id} className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-bold text-sm text-slate-200">{group.title}</h4>
                      {group.required && (
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                          Required
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {group.options.map((opt) => {
                        const isSelected = selectedOptionsMap[group.id]?.id === opt.id;
                        return (
                          <label
                            key={opt.id}
                            onClick={() => handleOptionSelect(group.id, opt)}
                            className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-sky-950/80 border-sky-500/80 text-white shadow-sm'
                                : 'bg-slate-900 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                  isSelected ? 'border-sky-400 bg-sky-500' : 'border-slate-600'
                                }`}
                              >
                                {isSelected && <Check className="w-3 h-3 text-slate-950 stroke-[3]" />}
                              </div>
                              <span className="text-xs font-medium">{opt.name}</span>
                            </div>
                            <span className="text-xs font-mono font-bold text-amber-300">
                              {opt.price > 0 ? `+$${opt.price.toFixed(2)}` : 'Free'}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Special Instructions Note */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Special Requests / Dietary Notes
              </label>
              <textarea
                rows={2}
                placeholder="e.g. Extra chili sauce, less oil, separate gravy..."
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions: Qty & Submit Button */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4 sticky bottom-0">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-200"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-bold text-sm text-white font-mono">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-200"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-sky-950/50 flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart</span>
            </div>
            <span className="font-mono text-base font-extrabold text-amber-300">${totalPrice.toFixed(2)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

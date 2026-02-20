import { X, Trash2, ShoppingBag, MessageCircle, Plus, Minus } from 'lucide-react';

const WA_NUMBER = '5491122444079'; // +54 9 11 2244-4079

function buildWhatsAppMessage(items) {
  const lines = items.map(
    (item) =>
      `• ${item.product.name} (${item.gramaje.label}) x${item.qty} — $${(item.unitPrice * item.qty).toLocaleString('es-AR')}`
  );
  const total = items.reduce((acc, i) => acc + i.unitPrice * i.qty, 0);

  const text = [
    '¡Hola! 👋 Quiero realizar el siguiente pedido:',
    '----------------------------------',
    ...lines,
    '----------------------------------',
    `Total estimado: $${total.toLocaleString('es-AR')}`,
    '¿Me confirman stock y formas de pago?',
  ].join('\n');

  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function CartSidebar({ items, onClose, onUpdateQty, onRemove }) {
  const total     = items.reduce((acc, i) => acc + i.unitPrice * i.qty, 0);
  const itemCount = items.reduce((acc, i) => acc + i.qty, 0);
  const isEmpty   = items.length === 0;

  function handleSend() {
    window.open(buildWhatsAppMessage(items), '_blank', 'noopener');
  }

  return (
    <>
      {/* Overlay */}
      <div
        className="overlay-fade fixed inset-0 bg-black/40 backdrop-blur-[2px] z-40"
        onClick={onClose}
      />

      {/* Panel lateral */}
      <aside className="cart-sidebar fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-cream-200 bg-cream-50">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} className="text-olive-600" />
            <h2 className="font-semibold text-wood-800 text-base">
              Mi Pedido
            </h2>
            {!isEmpty && (
              <span className="bg-olive-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-cream-200 text-wood-400 hover:text-wood-700 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto px-4 py-3">
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-20 h-20 rounded-full bg-cream-100 flex items-center justify-center">
                <ShoppingBag size={36} className="text-cream-300" />
              </div>
              <div>
                <p className="font-medium text-wood-600">Tu pedido está vacío</p>
                <p className="text-sm text-wood-300 mt-1">
                  Agregá productos del catálogo
                </p>
              </div>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3 bg-cream-50 rounded-xl p-3"
                >
                  {/* Imagen pequeña */}
                  <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-cream-100">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-wood-800 leading-snug line-clamp-1">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-wood-400 mt-0.5">
                      {item.gramaje.label} · ${item.unitPrice.toLocaleString('es-AR')} c/u
                    </p>

                    {/* Controles cantidad */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQty(item.key, -1)}
                        className="w-6 h-6 rounded-md bg-cream-200 hover:bg-cream-300 flex items-center justify-center text-wood-600 transition-colors"
                      >
                        <Minus size={12} strokeWidth={2.5} />
                      </button>
                      <span className="text-sm font-bold text-wood-800 w-5 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.key, +1)}
                        className="w-6 h-6 rounded-md bg-olive-100 hover:bg-olive-200 flex items-center justify-center text-olive-700 transition-colors"
                      >
                        <Plus size={12} strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal + eliminar */}
                  <div className="flex flex-col items-end justify-between flex-shrink-0">
                    <button
                      onClick={() => onRemove(item.key)}
                      className="p-1 rounded-md hover:bg-red-50 text-wood-300 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                    <p className="text-sm font-bold text-wood-800">
                      ${(item.unitPrice * item.qty).toLocaleString('es-AR')}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer con total y botón WA */}
        {!isEmpty && (
          <div className="border-t border-cream-200 px-5 py-4 space-y-4 bg-white">
            {/* Desglose */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-wood-400">
                <span>Subtotal ({itemCount} {itemCount === 1 ? 'ítem' : 'ítems'})</span>
                <span>${total.toLocaleString('es-AR')}</span>
              </div>
              <div className="flex justify-between text-sm text-wood-400">
                <span>Envío</span>
                <span className="text-olive-600 font-medium">A coordinar</span>
              </div>
              <div className="flex justify-between font-bold text-wood-800 text-base pt-1 border-t border-cream-100">
                <span>Total estimado</span>
                <span>${total.toLocaleString('es-AR')}</span>
              </div>
            </div>

            <p className="text-[11px] text-wood-300 text-center leading-relaxed">
              Los precios no incluyen IVA. Sujeto a confirmación de stock.
            </p>

            {/* Botón WhatsApp */}
            <button
              onClick={handleSend}
              className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.98] text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-[#25D366]/30 text-sm"
            >
              <MessageCircle size={20} strokeWidth={2} />
              Enviar pedido por WhatsApp
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

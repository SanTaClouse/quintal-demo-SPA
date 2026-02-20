import { useState } from 'react';
import { Plus, Check } from 'lucide-react';
import { GRAMAJES } from '../data/products';

export default function ProductCard({ product, onAdd, animDelay = 0 }) {
  const [selectedGramaje, setSelectedGramaje] = useState(1);
  const [added,           setAdded]           = useState(false);
  const [imgError,        setImgError]        = useState(false);

  const gramaje   = GRAMAJES[selectedGramaje];
  const unitPrice = Math.round(product.pricePerKg * gramaje.factor);

  function handleAdd() {
    onAdd({ product, gramaje, unitPrice });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  }

  // Fallback visual cuando la imagen no carga
  const fallbackStyle = {
    background: product.gradient
      ? `linear-gradient(135deg, ${product.gradient[0]}, ${product.gradient[1]})`
      : 'linear-gradient(135deg, #fef9ec, #fde68a)',
  };

  return (
    <article
      className="product-card bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col"
      style={{ animationDelay: `${animDelay}ms` }}
    >
      {/* Imagen con fallback de gradiente + emoji */}
      <div className="relative overflow-hidden h-44 sm:h-48">
        {/* Fallback siempre presente detrás */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={fallbackStyle}
        >
          <span className="text-6xl select-none" role="img" aria-label={product.name}>
            {product.emoji || '🌿'}
          </span>
        </div>

        {/* Imagen real encima del fallback */}
        {!imgError && (
          <img
            src={product.image}
            alt={product.name}
            className="card-image absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}

        {product.badge && (
          <span className="absolute top-3 left-3 bg-olive-600 text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full shadow z-10">
            {product.badge}
          </span>
        )}
      </div>

      {/* Contenido */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <h3 className="font-semibold text-wood-800 text-sm leading-snug">
            {product.name}
          </h3>
          <p className="text-xs text-wood-400 mt-0.5 leading-relaxed line-clamp-2">
            {product.detail}
          </p>
        </div>

        {/* Selector de gramaje */}
        <div className="flex gap-1.5">
          {GRAMAJES.map((g, idx) => (
            <button
              key={g.label}
              onClick={() => setSelectedGramaje(idx)}
              className={`flex-1 text-xs font-medium py-1.5 rounded-lg border transition-all duration-150 ${
                selectedGramaje === idx
                  ? 'bg-olive-600 border-olive-600 text-white shadow-sm'
                  : 'bg-cream-50 border-cream-200 text-wood-600 hover:border-olive-400 hover:text-olive-700'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        {/* Precio + Botón agregar */}
        <div className="flex items-center justify-between mt-auto pt-1">
          <div>
            <span className="text-xs text-wood-400">Precio</span>
            <p className="text-wood-800 font-bold text-lg leading-none">
              ${unitPrice.toLocaleString('es-AR')}
            </p>
            <span className="text-[10px] text-wood-300">
              ${product.pricePerKg.toLocaleString('es-AR')}/kg
            </span>
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
              added
                ? 'bg-olive-500 text-white scale-95'
                : 'bg-wood-700 text-white hover:bg-wood-600 active:scale-95'
            }`}
          >
            {added ? (
              <>
                <Check size={15} strokeWidth={2.5} />
                <span>Listo</span>
              </>
            ) : (
              <>
                <Plus size={15} strokeWidth={2.5} />
                <span>Agregar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

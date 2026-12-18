import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatPrice } from '../utils/productUtils';

export function SetupBuilder() {
  const { products, addToCart } = useShop();
  const navigate = useNavigate();

  const [inputId, setInputId] = useState('1');
  const [audioId, setAudioId] = useState('3');
  const [screenId, setScreenId] = useState('5');
  const [added, setAdded] = useState(false);

  const selectedIds = [inputId, audioId, screenId]
    .filter((id) => id !== 'none')
    .map((id) => Number(id));

  const selectedProducts = selectedIds
    .map((id) => products.find((p) => Number(p.id) === id))
    .filter(Boolean);

  const rawSum = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const discount = selectedProducts.length >= 2 ? Math.round(rawSum * 0.1) : 0;
  const finalSum = rawSum - discount;

  function handleAddBundle() {
    selectedIds.forEach((id) => addToCart(id, 1));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2600);
  }

  return (
    <div className="surface-card setup-builder">
      <div className="setup-builder__grid">
        <div className="setup-builder__slots">
          <div className="field-box">
            <label className="field-label" htmlFor="slot-input-dev">
              1. Периферия ввода
            </label>
            <select
              id="slot-input-dev"
              className="field-input"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
            >
              <option value="1">Клавиатура Key Pro 75% — 8 900 ₽</option>
              <option value="2">Мышь Pulse Air Wireless — 5 400 ₽</option>
            </select>
          </div>

          <div className="field-box">
            <label className="field-label" htmlFor="slot-audio-dev">
              2. Аудио и стриминг
            </label>
            <select
              id="slot-audio-dev"
              className="field-input"
              value={audioId}
              onChange={(e) => setAudioId(e.target.value)}
            >
              <option value="3">Наушники Studio ANC Max — 11 900 ₽</option>
              <option value="4">Микрофон Broadcast Cast — 13 400 ₽</option>
              <option value="7">Веб-камера Vision Pro 4K — 9 400 ₽</option>
              <option value="none">Не добавлять аудио</option>
            </select>
          </div>

          <div className="field-box">
            <label className="field-label" htmlFor="slot-screen-dev">
              3. Экран рабочей станции
            </label>
            <select
              id="slot-screen-dev"
              className="field-input"
              value={screenId}
              onChange={(e) => setScreenId(e.target.value)}
            >
              <option value="5">Монитор 27&quot; Clarity 4K USB-C — 34 900 ₽</option>
              <option value="none">Без монитора</option>
            </select>
          </div>

          {selectedProducts.length > 0 && (
            <div className="setup-thumbs-row">
              {selectedProducts.map((p) => (
                <div key={p.id} className="setup-thumb-chip">
                  <img
                    src={p.image}
                    alt={p.imageAlt || p.name}
                    width={64}
                    height={44}
                  />
                  <span>{p.shortName}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="calc-box setup-builder__summary">
          <span className="badge-pill badge-pill--amber">Конфигуратор комплекта −10%</span>
          <h3 className="setup-builder__title">
            Ваша сборка ({selectedProducts.length} устр.)
          </h3>
          <div className="calc-box__row">
            <span>По отдельности:</span>
            <s>{formatPrice(rawSum)}</s>
          </div>
          <div className="calc-box__row calc-box__row--discount">
            <span>Экономия за комплект:</span>
            <strong>−{formatPrice(discount)}</strong>
          </div>
          <div className="calc-box__total">
            <span>Цена сетапа:</span>
            <strong className="calc-box__sum">{formatPrice(finalSum)}</strong>
          </div>
          <button
            type="button"
            className="btn-volt btn-volt--light btn-volt--full"
            onClick={handleAddBundle}
          >
            {added ? 'Комплект добавлен в корзину ✓' : 'Добавить весь сетап в корзину'}
          </button>
          {added && (
            <button
              type="button"
              className="btn-volt btn-volt--ghost-light btn-volt--sm btn-volt--full"
              onClick={() => navigate('/cart')}
            >
              Перейти в корзину →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

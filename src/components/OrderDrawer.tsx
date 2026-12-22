import { useEffect, useRef, useState } from 'react';
import { Bag, Close, Minus, Plus, Trash, WhatsApp } from './Icons';
import { asset, inr, restaurant } from '../data/restaurant';
import {
  buildOrderMessage,
  cartCount,
  cartLines,
  cartSubtotal,
  cartTotal,
  DELIVERY_AREA,
  DELIVERY_FEE,
  makeWhatsAppUrl,
  type Cart,
  type Fulfilment,
} from '../lib/order';
import { useModal } from '../lib/useModal';

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  cart: Cart;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onDelete: (id: string) => void;
  onBrowse: () => void;
}

export function OrderDrawer({
  open,
  onClose,
  cart,
  onAdd,
  onRemove,
  onDelete,
  onBrowse,
}: OrderDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [fulfilment, setFulfilment] = useState<Fulfilment>('pickup');

  useModal(open, onClose, drawerRef);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const lines = cartLines(cart);
  const count = cartCount(cart);
  const subtotal = cartSubtotal(cart);
  const total = cartTotal(cart, fulfilment);
  const whatsappUrl = makeWhatsAppUrl(buildOrderMessage(cart, fulfilment));

  return (
    <div
      className="modal-overlay modal-overlay--drawer"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={drawerRef}
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
      >
        <div className="drawer-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              {count > 0 ? `${count} ${count === 1 ? 'item' : 'items'}` : 'Your order'}
            </p>
            <h2 id="order-title" className="modal-title">
              Your order
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close order"
          >
            <Close width={20} height={20} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="order-empty">
            <span className="order-empty__icon" aria-hidden="true">
              <Bag width={30} height={30} />
            </span>
            <h3>Your order is empty</h3>
            <p>Add a few favourites from the menu and we’ll have them packed warm.</p>
            <button type="button" className="btn btn-primary" onClick={onBrowse}>
              Explore the menu
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-scroll">
              <ul className="order-lines" aria-label="Items in your order">
                {lines.map(({ dish, qty }) => (
                  <li className="order-line" key={dish.id}>
                    <img
                      src={asset(dish.image)}
                      alt=""
                      width={76}
                      height={76}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="order-line__body">
                      <div className="order-line__top">
                        <div>
                          <strong>{dish.name}</strong>
                          <span>{inr(dish.price)} each</span>
                        </div>
                        <span className="order-line__total">{inr(dish.price * qty)}</span>
                      </div>
                      <div className="order-line__controls">
                        <div className="qty-stepper" role="group" aria-label={`Quantity for ${dish.name}`}>
                          <button
                            type="button"
                            onClick={() => onRemove(dish.id)}
                            aria-label={`Remove one ${dish.name}`}
                          >
                            <Minus width={14} height={14} />
                          </button>
                          <span aria-label={`${qty} in order`}>{qty}</span>
                          <button
                            type="button"
                            onClick={() => onAdd(dish.id)}
                            aria-label={`Add one more ${dish.name}`}
                          >
                            <Plus width={14} height={14} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove-btn"
                          onClick={() => onDelete(dish.id)}
                          aria-label={`Remove ${dish.name} from order`}
                        >
                          <Trash width={16} height={16} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="fulfilment">
                <div className="segmented" role="group" aria-label="Choose pickup or delivery">
                  {(['pickup', 'delivery'] as Fulfilment[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={fulfilment === option ? 'is-active' : ''}
                      aria-pressed={fulfilment === option}
                      onClick={() => setFulfilment(option)}
                    >
                      {option === 'pickup' ? 'Pickup' : 'Delivery'}
                    </button>
                  ))}
                </div>
                <p>
                  {fulfilment === 'pickup'
                    ? `Pickup from ${restaurant.address.line1} · Ready in 20–25 min`
                    : `Delivery · ${DELIVERY_AREA} · 35–45 min · ${inr(DELIVERY_FEE)}`}
                </p>
              </div>

              <div className="order-summary">
                <div>
                  <span>Subtotal</span>
                  <span>{inr(subtotal)}</span>
                </div>
                {fulfilment === 'delivery' && (
                  <div>
                    <span>Delivery</span>
                    <span>{inr(DELIVERY_FEE)}</span>
                  </div>
                )}
                <div>
                  <span>Taxes</span>
                  <span>Extra as applicable</span>
                </div>
                <div className="order-total">
                  <span>Total</span>
                  <span>{inr(total)}</span>
                </div>
              </div>
            </div>

            <div className="drawer-foot">
              <a
                className="btn btn-primary btn-lg btn-block"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp width={19} height={19} />
                Place order on WhatsApp
              </a>
              <p className="modal-fineprint">
                You’ll be taken to WhatsApp to confirm your order and payment. No payment is taken
                on this site.
              </p>
              <button type="button" className="btn btn-ghost btn-block" onClick={onBrowse}>
                Add more dishes
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

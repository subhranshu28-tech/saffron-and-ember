import { useState, type CSSProperties } from 'react';
import { Plus, Minus } from './Icons';
import {
  asset,
  categories,
  dishes,
  inr,
  restaurant,
  type CategoryId,
  type Dish,
} from '../data/restaurant';
import type { Cart } from '../lib/order';

interface MenuSectionProps {
  cart: Cart;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onBook: () => void;
}

type Filter = 'all' | CategoryId;

export function MenuSection({ cart, onAdd, onRemove, onBook }: MenuSectionProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const visibleDishes = filter === 'all' ? dishes : dishes.filter((dish) => dish.category === filter);

  return (
    <section className="section menu-section" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              The menu
            </p>
            <h2 id="menu-title" className="section-title">
              Dishes worth <em>coming back for.</em>
            </h2>
          </div>
          <p className="section-lead">
            A short, seasonal menu built around the tandoor, the slow pot and the spice shelf.
            Add a few favourites to your order, or join us and let us bring them to your table.
          </p>
        </div>

        <div className="filter-row" role="group" aria-label="Filter menu by category" data-reveal>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter-chip ${filter === category.id ? 'is-active' : ''}`}
              aria-pressed={filter === category.id}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="dish-grid" aria-live="polite">
          {visibleDishes.map((dish, index) => (
            <DishCard
              key={dish.id}
              dish={dish}
              qty={cart[dish.id] ?? 0}
              onAdd={onAdd}
              onRemove={onRemove}
              delay={Math.min(index, 5) * 70}
            />
          ))}
        </div>

        <div className="menu-foot" data-reveal>
          <p className="menu-foot__note">
            Prices in INR, exclusive of applicable taxes. Allergies or dietary needs? Tell us when
            you book and we’ll take care of the rest.
          </p>
          <div className="tasting-card">
            <div>
              <span className="tasting-card__label">For a longer evening</span>
              <p>{restaurant.tastingMenu}</p>
            </div>
            <button type="button" className="btn btn-outline btn-sm" onClick={onBook}>
              Book for tasting
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

interface DishCardProps {
  dish: Dish;
  qty: number;
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  delay: number;
}

function DishCard({ dish, qty, onAdd, onRemove, delay }: DishCardProps) {
  return (
    <article className="dish-card" data-reveal style={{ '--delay': `${delay}ms` } as CSSProperties}>
      <div className="dish-media">
        <img
          src={asset(dish.image)}
          alt={dish.imageAlt}
          width={1000}
          height={750}
          loading="lazy"
          decoding="async"
        />
        <span className="dish-tag">{dish.tag}</span>
      </div>
      <div className="dish-body">
        <div className="dish-title-row">
          <h3>{dish.name}</h3>
          <span className="dish-serves">{dish.serves}</span>
        </div>
        <p className="dish-desc">{dish.description}</p>
        <div className="dish-footer">
          <span className="dish-price">
            {inr(dish.price)}
            <span className="dish-price__note">excl. taxes</span>
          </span>
          {qty === 0 ? (
            <button
              type="button"
              className="add-btn"
              onClick={() => onAdd(dish.id)}
              aria-label={`Add ${dish.name} to order`}
            >
              <Plus width={16} height={16} />
              Add
            </button>
          ) : (
            <div className="qty-stepper" role="group" aria-label={`Quantity for ${dish.name}`}>
              <button
                type="button"
                onClick={() => onRemove(dish.id)}
                aria-label={`Remove one ${dish.name}`}
              >
                <Minus width={15} height={15} />
              </button>
              <span aria-live="polite" aria-label={`${qty} in order`}>
                {qty}
              </span>
              <button
                type="button"
                onClick={() => onAdd(dish.id)}
                aria-label={`Add one more ${dish.name}`}
              >
                <Plus width={15} height={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

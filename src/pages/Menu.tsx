import { useState } from 'react'
import './Menu.css'

type DishBadge = 'Vegetarian' | "Chef's Choice" | 'Crowd Favorite'

interface Dish {
  id: string
  name: string
  price: number
  description: string
  image: string
  badge?: DishBadge
}

interface MenuSection {
  featured: Dish
  items: Dish[]
}

const MENU: Record<string, MenuSection> = {
  breakfast: {
    featured: {
      id: 'mamas-hash',
      name: "Mama's Famous Hash",
      price: 14.50,
      description:
        'Our signature house-made corned beef, slow-cooked overnight and mixed with crispy diced potatoes, sweet bell peppers, and caramelized onions. Crowned with two farm-fresh eggs cooked to order and served with thick-cut sourdough toast.',
      image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=620&q=80',
      badge: "Chef's Choice",
    },
    items: [
      {
        id: 'lumberjack-stack',
        name: 'The Lumberjack Stack',
        price: 11.00,
        description: 'Three massive, fluffy buttermilk pancakes served with real maple syrup and whipped butter.',
        image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&q=80',
      },
      {
        id: 'two-egg-classic',
        name: 'Two-Egg Classic',
        price: 9.50,
        description: 'Two eggs your way, choice of applewood smoked bacon or sausage links, hashbrowns, and toast.',
        image: 'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?w=300&q=80',
      },
      {
        id: 'avo-toast',
        name: 'Uptown Avocado Toast',
        price: 12.00,
        description: 'Mashed avocado on thick multigrain, topped with a soft poached egg and red pepper flakes.',
        image: 'https://images.unsplash.com/photo-1588138431486-b80c3e303fc7?w=300&q=80',
        badge: 'Vegetarian',
      },
      {
        id: 'sunrise-parfait',
        name: 'Sunrise Parfait',
        price: 7.50,
        description: 'Layers of Greek yogurt, house-made honey granola, and seasonal fresh berries.',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&q=80',
        badge: 'Vegetarian',
      },
    ],
  },
  lunch: {
    featured: {
      id: 'club-sandwich',
      name: "Mama's Club Sandwich",
      price: 13.50,
      description:
        "Triple-stacked with slow-roasted turkey breast, crispy bacon, ripe tomatoes, fresh romaine, and our house-made aioli on thick white toast. Served with coleslaw and a dill pickle spear.",
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=620&q=80',
      badge: 'Crowd Favorite',
    },
    items: [
      {
        id: 'homestyle-chili',
        name: 'Homestyle Chili',
        price: 8.50,
        description: 'Rich, slow-simmered beef and bean chili topped with shredded cheddar and green onions.',
        image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=300&q=80',
      },
      {
        id: 'soup-half',
        name: 'Soup & Half Sandwich',
        price: 10.00,
        description: "Today's soup paired with half a Mama's Club — the perfect midday combo.",
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=300&q=80',
      },
      {
        id: 'cobb-salad',
        name: 'Classic Cobb Salad',
        price: 11.50,
        description: 'Romaine, grilled chicken, hard-boiled egg, avocado, tomatoes, bacon, and blue cheese with house ranch.',
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80',
      },
      {
        id: 'classic-blt',
        name: 'Classic BLT',
        price: 9.00,
        description: 'Crispy applewood bacon, fresh tomato, and crisp iceberg on thick sourdough with garlic mayo.',
        image: 'https://images.unsplash.com/photo-1591299177061-2151e53fcaea?w=300&q=80',
      },
    ],
  },
  dinner: {
    featured: {
      id: 'mamas-meatloaf',
      name: "Mama's Meatloaf",
      price: 16.50,
      description:
        "A towering slice of homestyle comfort smothered in rich brown gravy. Served alongside buttery mashed potatoes and glazed honey-roasted carrots — exactly the way Mama always made it.",
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=620&q=80',
      badge: "Chef's Choice",
    },
    items: [
      {
        id: 'country-fried-steak',
        name: 'Country Fried Steak',
        price: 18.00,
        description: 'Hand-breaded cube steak, pan-fried golden and blanketed in peppery cream gravy with mashed potatoes.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&q=80',
      },
      {
        id: 'roast-chicken',
        name: 'Roast Chicken Plate',
        price: 17.50,
        description: 'Half a slow-roasted herb chicken with seasonal vegetables, pan gravy, and a warm biscuit.',
        image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c8?w=300&q=80',
      },
      {
        id: 'shrimp-grits',
        name: 'Shrimp & Grits',
        price: 19.00,
        description: 'Gulf shrimp sautéed with andouille, peppers, and a Creole butter sauce over stone-ground cheddar grits.',
        image: 'https://images.unsplash.com/photo-1559742811-822873691df8?w=300&q=80',
      },
      {
        id: 'mushroom-veggie-burger',
        name: 'Mushroom Veggie Burger',
        price: 14.00,
        description: 'A hearty portobello and lentil patty, grilled and served with roasted peppers, greens, and chipotle aioli.',
        image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=300&q=80',
        badge: 'Vegetarian',
      },
    ],
  },
}

const TABS = ['breakfast', 'lunch', 'dinner'] as const
type Tab = (typeof TABS)[number]

export default function Menu() {
  const [activeTab, setActiveTab] = useState<Tab>('breakfast')
  const section = MENU[activeTab]

  return (
    <div className="menu-page">

      {/* ─── PAGE HEADER ────────────────────────────────────────────────── */}
      <header className="menu-header">
        <h1 className="menu-page-title">Our Classic Menu</h1>
        <p className="menu-page-sub">
          Serving up hot, fresh, and hearty home-style meals just like Mama used to make. Dig in and stay awhile.
        </p>
      </header>

      {/* ─── TAB NAV ────────────────────────────────────────────────────── */}
      <div className="menu-tabs-wrap">
        <div className="menu-tabs">
          {TABS.map(tab => (
            <button
              key={tab}
              id={`tab-${tab}`}
              className={`menu-tab${activeTab === tab ? ' menu-tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
        <hr className="menu-tabs-line" />
      </div>

      {/* ─── CONTENT ────────────────────────────────────────────────────── */}
      <div className="menu-content container">

        {/* Featured dish */}
        <div className="menu-featured" id={`featured-${section.featured.id}`}>
          {section.featured.badge && (
            <span className={`badge menu-featured-badge ${section.featured.badge === 'Vegetarian' ? 'badge-green' : 'badge-red'}`}>
              {section.featured.badge}
            </span>
          )}
          <div className="menu-featured-img-wrap">
            <img
              src={section.featured.image}
              alt={section.featured.name}
              className="menu-featured-img"
              loading="lazy"
            />
          </div>
          <div className="menu-featured-body">
            <div className="menu-featured-title-row">
              <h2 className="menu-featured-name">{section.featured.name}</h2>
              <span className="menu-featured-price">${section.featured.price.toFixed(2)}</span>
            </div>
            <p className="menu-featured-desc">{section.featured.description}</p>
          </div>
        </div>

        {/* 2×2 item grid */}
        <div className="menu-grid">
          {section.items.map(item => (
            <div key={item.id} className="menu-item" id={`item-${item.id}`}>
              <div className="menu-item-img-wrap">
                <img src={item.image} alt={item.name} className="menu-item-img" loading="lazy" />
                {item.badge && (
                  <span className={`badge menu-item-badge ${item.badge === 'Vegetarian' ? 'badge-green' : 'badge-red'}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <div className="menu-item-body">
                <div className="menu-item-title-row">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <span className="menu-item-price">${item.price.toFixed(2)}</span>
                </div>
                <p className="menu-item-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

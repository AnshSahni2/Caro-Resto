import './OurStory.css'

const TESTIMONIALS = [
  {
    id: 'arthur',
    initial: 'A',
    name: 'Arthur P.',
    quote:
      "I've been coming here every Sunday since 1989. The meatloaf tastes exactly the same, and the waitresses still know my name before I sit down. It's the best part of my week.",
  },
  {
    id: 'sarah',
    initial: 'S',
    name: 'Sarah J.',
    quote:
      "There's something magical about the coffee here. It pairs perfectly with the buttermilk pancakes. You can taste the history in the food. It's an absolute gem.",
  },
  {
    id: 'michael',
    initial: 'M',
    name: 'Michael T.',
    quote:
      "Brought my kids here to show them what a real diner feels like. They put away their phones and we actually talked. The milkshakes are legendary for a reason.",
  },
]

export default function OurStory() {
  return (
    <div className="story-page">

      {/* ─── OPENING ────────────────────────────────────────────────────── */}
      <section className="story-opening">
        <div className="container-wide story-opening-grid">
          <div className="story-opening-text">
            <p className="story-since">Since 1952</p>
            <h1 className="story-headline">
              Serving warm memories,<br />one plate at a time.
            </h1>
            <p className="story-intro">
              Welcome to the heart of the neighborhood. Before there were drive-thrus and delivery apps,
              there was Mama's. A place where the coffee is always hot, the pie is baked fresh,
              and every face at the counter feels like family.
            </p>
          </div>
          <div className="story-opening-img-wrap">
            <div className="story-opening-img-card">
              <img
                src="https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80"
                alt="Mama's Retro Diner exterior"
                className="story-opening-img"
                loading="lazy"
              />
              <p className="story-img-caption">OPENING DAY, 1953</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAMILY RECIPE ──────────────────────────────────────────────── */}
      <section className="story-recipe-section">
        <div className="container-wide story-recipe-grid">
          <div className="story-recipe-text">
            <h2 className="story-recipe-title">The Family Recipe</h2>
            <p className="story-recipe-body">
              It all started with a cherry pie and a dream. Mama (Eleanor to her friends, but
              Mama to everyone who walked through the door) opened this diner with a little more
              than her grandmother's recipes and a genuine love for feeding people.
            </p>
            <p className="story-recipe-body">
              Through decades of changing fads and fast-paced living, we've held fast to the belief
              that good food takes time. We still peel our own potatoes, crack fresh eggs for every
              omelet, and simmer our gravies low and slow. It's not the easy way, but it's the
              home-style way.
            </p>
            <p className="story-recipe-body">
              Today, the diner is run by the third generation. We've updated the upholstery a few
              times, but the counter is the same one your grandparents may have sat at. We believe
              that when you sit in our booths, you aren't just a customer; you're pulling up a
              chair at our family table.
            </p>
          </div>
          <div className="story-recipe-imgs">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80"
              alt="Mama's portrait"
              className="story-portrait"
              loading="lazy"
            />
            <div className="story-recipe-small-imgs">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&q=80"
                alt="Our current kitchen staff"
                className="story-small-img"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&q=80"
                alt="Our kitchen"
                className="story-small-img"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── VALUES ─────────────────────────────────────────────────────── */}
      <section className="story-values-section">
        <div className="container">
          <div className="story-values-grid">
            <div className="story-value-card story-value-card--salmon" id="value-freshness">
              <div className="value-icon">🍅</div>
              <h3 className="value-title">Uncompromising Freshness</h3>
              <p className="value-body">
                We don't do shortcuts. Our vegetables are delivered daily from local farms, our
                ground beef is pressed by hand every morning, and our bakery case is filled before
                the sun comes up. When we say home-style, we mean prepared with the same care and
                fresh ingredients you'd use in your own kitchen.
              </p>
            </div>
            <div className="story-value-card story-value-card--tan" id="value-tradition">
              <div className="value-icon value-icon--charcoal">📽</div>
              <h3 className="value-title">Honoring Tradition</h3>
              <p className="value-body">
                Some things shouldn't change. We still use the original cast-iron griddle from 1952
                because it holds flavor like nothing else. Our menu remains a testament to classic
                American fare — unpretentious, generous, and reliably delicious. It's comfort food
                the way it was meant to be.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ───────────────────────────────────────────────── */}
      <section className="story-testimonials-section">
        <div className="container">
          <div className="testimonials-header">
            <h2 className="testimonials-title">Word on the Street</h2>
            <p className="testimonials-sub">From Our Regulars</p>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map(t => (
              <div key={t.id} className="testimonial-card" id={`testimonial-${t.id}`}>
                <span className="testimonial-quote-icon">&ldquo;</span>
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.initial}</div>
                  <span className="testimonial-name">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <section className="hero">
        <div className="overlay"></div>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <h1>Luxury Coffee Experience</h1>
          <p>Crafted with passion, served with elegance</p>
          <Link to="/coffee"><button>Explore Menu</button></Link>
        </motion.div>
      </section>

      <div className="company-wrapper">
        <img src="https://images.unsplash.com/photo-1611162458324-aae1eb4129a4?auto=format&fit=crop&w=500&q=80" alt="Coffee Branch Sticker" className="coffee-sticker" />
        
        <motion.section 
          className="company"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>About Café Vanté</h2>
          <p>
            Founded by <strong>Syed</strong>, Café Vanté is built on passion, luxury,
            and unforgettable taste. Every cup is crafted with premium beans, rich aromas,
            and elegant presentation to create an experience that feels timeless.
          </p>
          <p>
            From handcrafted coffees to curated hampers and gourmet cookies,
            Café Vanté is designed for those who appreciate comfort, quality,
            and the art of fine café culture.
          </p>
        </motion.section>
      </div>

      <section className="gourmet">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1>Gourmet<br/>Experience</h1>
          <p className="gourmet-desc">
            At Café Vanté, the coffee and food we serve, complement each other. 
            Our Menu has been thoughtfully curated to serve our customers from across the city.
          </p>
          <div className="divider"></div>
        </motion.div>

        <div className="gourmet-grid">
          {[
            { title: "Hand Selected Coffee", desc: "The single-origin coffee grown in our partner estates is selectively harvested and masterfully roasted to manifest the richness of its unique character.", svg: <><path d="M12 22S7 16 7 10C7 6 10 3 14 3c0 0 4 3 4 8 0 5-6 11-6 11z"/><path d="M12 22V10"/></> },
            { title: "Bean & Brews", desc: "From the farm estates to your cup, our coffee beans go through a transformation that makes it possible for us to serve you delectable and aromatic brews.", svg: <><path d="M17 8C15 5 10 3 6 5c-4 2-5 8-2 12 3 4 8 5 12 3 4-2 4-8 1-12z"/><path d="M16 6c-2 4-6 6-10 12"/></> },
            { title: "Your Vanté Cup", desc: "Each cup served here has a distinct taste that will make you slip away from the humdrum of life or give you the caffeine kick you are looking for. Your Vanté cup can be everything you want it to be.", svg: <><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><path d="M6 1v3M10 1v3M14 1v3"/></> }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              className="gourmet-item"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
            >
              <svg viewBox="0 0 24 24">{item.svg}</svg>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="categories">
        {[
          { to: "/coffee", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1000", text: "Coffees" },
          { to: "/cookies", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000", text: "Cookies" },
          { to: "/hampers", img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1000", text: "Hampers" }
        ].map((cat, idx) => (
          <motion.div
            key={idx}
            className="category-card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <Link to={cat.to}>
              <img src={cat.img} alt={cat.text} />
              <div className="overlay-text">{cat.text}</div>
            </Link>
          </motion.div>
        ))}
      </section>

      <section className="top-picks">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Top Picks of the Day</h2>
          <p className="top-picks-desc">
            Curated by our master baristas and pastry chefs, these are the current favorites that perfectly capture the luxurious essence of Café Vanté.
          </p>
          <div className="divider"></div>
        </motion.div>

        <div className="top-picks-grid">
          {[
            { img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600", title: "Signature Espresso", desc: "A rich, concentrated shot of our finest dark roast. Bold, intense, and the perfect foundation for your day." },
            { img: "https://cdn.shopify.com/s/files/1/0645/6465/files/Protein-Oatmeal-1.jpg?v=1599851852", title: "Gourmet Oatmeal", desc: "Warm, chewy, and perfectly spiced. Baked fresh daily with premium artisan oats and a delicate hint of cinnamon." },
            { img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600", title: "Classic Mocha", desc: "A luxurious blend of rich espresso, steamed milk, and premium dark chocolate, finished with a crown of velvety foam." }
          ].map((pick, idx) => (
            <motion.div 
              key={idx}
              className="top-picks-item"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
            >
              <div className="image-wrapper">
                 <img src={pick.img} alt={pick.title} />
              </div>
              <h3>{pick.title}</h3>
              <p>{pick.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Home;

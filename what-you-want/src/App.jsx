import { useRef, useState, forwardRef } from "react";
import HTMLFlipBook from "react-pageflip";
import "./App.css";

const restaurant = {
  name: "THE OLIVE TABLE",
  tagline: "A little taste of something beautiful",
  description:
    "Discover a thoughtfully crafted menu inspired by fresh ingredients, beautiful flavours and unforgettable moments.",
  location: "Kerala, India",
  phone: "+91 98765 43210",
};

const menuPages = [
  {
    category: "STARTERS",
    subtitle: "A beautiful beginning",
    items: [
      {
        name: "Crispy Chicken Wings",
        description: "Golden crispy wings with our signature sauce.",
        price: 229,
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800",
      },
      {
        name: "Creamy Mushroom Soup",
        description: "Rich mushroom soup finished with fresh herbs.",
        price: 149,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
      },
      {
        name: "Garlic Bread",
        description: "Toasted bread with garlic butter and herbs.",
        price: 119,
        image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=800",
      },
      {
        name: "Chicken Nuggets",
        description: "Crispy golden bites served with a dip.",
        price: 179,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800",
      },
      {
        name: "French Onion Soup",
        description: "Classic slow-cooked onion soup with herbs.",
        price: 169,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
      },
    ],
  },
  {
    category: "MAIN COURSE",
    subtitle: "Made to be remembered",
    items: [
      {
        name: "Creamy Alfredo Pasta",
        description: "Pasta in a silky white sauce with parmesan.",
        price: 249,
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800",
      },
      {
        name: "Grilled Chicken Meal",
        description: "Herb grilled chicken with delicious sides.",
        price: 299,
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=800",
      },
      {
        name: "Chicken Biriyani",
        description: "Fragrant rice layered with aromatic spices.",
        price: 219,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800",
      },
      {
        name: "Margherita Pizza",
        description: "Classic pizza with tomato, basil and cheese.",
        price: 269,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
      },
      {
        name: "White Sauce Pasta",
        description: "Creamy pasta with herbs and fresh seasoning.",
        price: 239,
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800",
      },
    ],
  },
  {
    category: "BURGERS & MORE",
    subtitle: "A little indulgence",
    items: [
      {
        name: "Classic Cheese Burger",
        description: "Juicy burger with melted cheese and greens.",
        price: 199,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      },
      {
        name: "Loaded French Fries",
        description: "Crispy fries with our delicious special topping.",
        price: 139,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",
      },
      {
        name: "Double Beef Burger",
        description: "Double layers with cheese and house sauce.",
        price: 279,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=800",
      },
      {
        name: "Chicken Sandwich",
        description: "Grilled chicken with fresh and crunchy greens.",
        price: 189,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800",
      },
      {
        name: "Crispy Chicken Wrap",
        description: "Crispy chicken wrapped with fresh vegetables.",
        price: 179,
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800",
      },
    ],
  },
  {
    category: "DESSERTS & DRINKS",
    subtitle: "Save room for something sweet",
    items: [
      {
        name: "Chocolate Cake",
        description: "Soft chocolate cake with a rich chocolate finish.",
        price: 159,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
      },
      {
        name: "Strawberry Drink",
        description: "A refreshing strawberry drink made fresh.",
        price: 129,
        image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800",
      },
      {
        name: "Vanilla Ice Cream",
        description: "Smooth and creamy classic vanilla ice cream.",
        price: 99,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
      },
      {
        name: "Blueberry Cheesecake",
        description: "Creamy cheesecake topped with blueberries.",
        price: 179,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800",
      },
      {
        name: "Chocolate Milkshake",
        description: "Thick chocolate shake with a creamy finish.",
        price: 149,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
      },
    ],
  },
];

// Each page is forwarded to the page-flip library.
const BookPage = forwardRef(function BookPage(
  { children, className = "", onClick },
  ref
) {
  return (
    <div className={`book-page ${className}`} ref={ref} onClick={onClick}>
      {children}
    </div>
  );
});

function App() {
  const bookRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);

  const openBook = () => {
    bookRef.current?.pageFlip().flipNext();
  };

  const nextPage = () => {
    bookRef.current?.pageFlip().flipNext();
  };

  const previousPage = () => {
    bookRef.current?.pageFlip().flipPrev();
  };

  const handleFlip = (event) => {
    setCurrentPage(event.data);
  };

  return (
    <main className="website">
      <header className="topbar">
        <a
          className="brand"
          href="#"
          onClick={(event) => {
            event.preventDefault();
            bookRef.current?.pageFlip().turnToPage(0);
          }}
        >
          WHAT YOU WANT<span>.</span>
        </a>

        <div className="topbar-label">
          <span className="status-dot"></span>
          DIGITAL MENU EXPERIENCE
        </div>

        <div className="topbar-location">
          {restaurant.location}
        </div>
      </header>

      <section className="experience">
        <div className="eyebrow">
          <span></span>
          {currentPage === 0
            ? "A PLACE FOR GOOD TASTE"
            : currentPage === 5
              ? "UNTIL WE MEET AGAIN"
              : "OUR MENU COLLECTION"}
          <span></span>
        </div>

        <div className="book-stage">
          <button
            className="side-nav side-prev"
            onClick={previousPage}
            disabled={currentPage === 0}
            aria-label="Previous page"
          >
            ‹
          </button>

          <HTMLFlipBook
            ref={bookRef}
            className="menu-book"
            width={520}
            height={720}
            size="stretch"
            minWidth={300}
            maxWidth={520}
            minHeight={500}
            maxHeight={720}
            drawShadow={true}
            flippingTime={1100}
            usePortrait={true}
            startPage={0}
            startZIndex={0}
            autoSize={true}
            maxShadowOpacity={0.42}
            showCover={true}
            mobileScrollSupport={false}
            useMouseEvents={true}
            clickEventForward={true}
            swipeDistance={25}
            showPageCorners={true}
            onFlip={handleFlip}
          >
            {/* FRONT COVER */}
            <BookPage className="cover-page">
              <div className="cover-image">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600"
                  alt="Elegant restaurant dining"
                />

                <div className="cover-overlay"></div>

                <div className="cover-content">
                  <span className="cover-kicker">
                    A PLACE FOR GOOD TASTE
                  </span>

                  <h1>{restaurant.name}</h1>

                  <p className="cover-tagline">
                    {restaurant.tagline}
                  </p>

                  <div className="cover-divider"></div>

                  <p className="cover-description">
                    {restaurant.description}
                  </p>

                </div>

                <div className="cover-footer">
                  <span>EST. 2026</span>
                  <span>FOOD · MOMENTS · MEMORIES</span>
                </div>

                {/* Invisible click area: no visible button */}
                <button
                  className="cover-click-area"
                  onClick={openBook}
                  aria-label="Open menu book"
                />
              </div>
            </BookPage>

            {/* FOUR MENU PAGES */}
            {menuPages.map((page, pageIndex) => (
              <BookPage className="menu-page" key={page.category}>
                <div className="page-top">
                  <span>THE OLIVE TABLE</span>
                  <span>MENU · 2026</span>
                </div>

                <div className="page-heading">
                  <p className="page-kicker">
                    A TASTE OF OUR KITCHEN
                  </p>

                  <h1>{page.category}</h1>

                  <div className="heading-decoration"></div>

                  <p>{page.subtitle}</p>
                </div>

                <div className="food-list">
                  {page.items.map((food, index) => (
                    <div
                      className="food-card"
                      key={food.name}
                      style={{ "--item-index": index }}
                    >
                      <div className="food-card-image">
                        <img src={food.image} alt={food.name} />
                        <span className="food-number">
                          0{index + 1}
                        </span>
                      </div>

                      <div className="food-info">
                        <h2>{food.name}</h2>
                        <p>{food.description}</p>

                        <div className="food-price">
                          ₹{food.price}
                        </div>
                      </div>

                      <div className="card-shine"></div>
                    </div>
                  ))}
                </div>

                <div className="page-bottom">
                  <span>MADE WITH LOVE & FRESH INGREDIENTS</span>
                  <span>
                    0{pageIndex + 1} / 04
                  </span>
                </div>
              </BookPage>
            ))}

            {/* CLOSING PAGE */}
            <BookPage className="closing-page">
              <div className="closing-decoration">✳</div>

              <p className="page-kicker">
                THE OLIVE TABLE
              </p>

              <h1>
                Good food.
                <br />
                Beautiful moments.
              </h1>

              <p className="closing-message">
                Thank you for spending a little time with us.
                We look forward to welcoming you again.
              </p>

              <div className="closing-line"></div>

              <p className="closing-contact">
                {restaurant.location}
              </p>

              <p className="closing-contact">
                {restaurant.phone}
              </p>

              <span className="closing-footer">
                UNTIL WE MEET AGAIN
              </span>
            </BookPage>
          </HTMLFlipBook>

          <button
            className="side-nav side-next"
            onClick={nextPage}
            disabled={currentPage === 5}
            aria-label="Next page"
          >
            ›
          </button>
        </div>

        <p className="bottom-note">
          SWIPE OR DRAG THE CORNER TO TURN THE PAGE
        </p>
      </section>
    </main>
  );
}

export default App;
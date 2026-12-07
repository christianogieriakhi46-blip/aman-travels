// =============================================================
// AMAN Travel & Book
//
// 1. PHOTOS   2. DATA   3. STATE   4. HELPERS
// 5. COMPONENTS   6. PAGES   7. ROUTING   8. EVENTS
// =============================================================

// =============================================================
// 1. PHOTOS
// Short name -> file path. Data rows below refer to these names.
// To add a photo: put the file in images/ and add a line here.
// =============================================================
const IMG = {
  "paris": "images/destinations/paris.jpg",
  "dubai": "images/destinations/dubai.jpg",
  "tokyo": "images/destinations/tokyo.jpg",
  "kyoto": "images/destinations/kyoto.jpg",
  "rome": "images/destinations/rome.jpg",
  "santorini": "images/destinations/santorini.jpg",
  "positano": "images/destinations/positano.jpg",
  "cinque-terre": "images/destinations/cinque-terre.jpg",
  "dolomites": "images/destinations/dolomites.jpg",
  "mount-fuji": "images/destinations/mount-fuji.jpg",
  "lake-como": "images/destinations/lake-como.jpg",
  "pisa": "images/destinations/pisa.jpg",
  "osaka": "images/destinations/osaka.jpg",
  "doha": "images/destinations/doha.jpg",
  "london": "images/destinations/london.jpg",
  "singapore": "images/destinations/singapore.jpg",
  "cape-town": "images/destinations/cape-town.jpg",
  "rio": "images/destinations/rio.jpg",
  "zermatt": "images/destinations/zermatt.jpg",
  "swiss-alps": "images/destinations/swiss-alps.jpg",
  "beijing": "images/destinations/beijing.jpg",
  "maldives": "images/destinations/maldives.jpg",
  "atrium-grand": "images/hotels/atrium-grand.jpg",
  "monarque": "images/hotels/monarque.jpg",
  "pyramids-view": "images/hotels/pyramids-view.jpg",
  "lusail-towers": "images/hotels/lusail-towers.jpg",
  "skyline-tower": "images/hotels/skyline-tower.jpg",
  "seafront-dinner": "images/activities/seafront-dinner.jpg",
  "fushimi-inari": "images/activities/fushimi-inari.jpg",
  "old-town-pub": "images/activities/old-town-pub.jpg",
  "seine-night": "images/activities/seine-night.jpg",
  "hero": "images/hero/home-hero.jpg"
};

// =============================================================
// 2. DATA
// Small helper functions turn each row into a readable object.
// To add an item, copy a row and change the values. The last value
// is the photo key from IMG above.
// colors = two hex colours used as a fallback when a photo is missing.
// =============================================================
const dest = (name, country, type, rating, price, colors, img) =>
  ({ name, country, type, rating, price, colors, img });
const hotel = (name, city, price, rating, colors, img) =>
  ({ name, city, price, rating, colors, img });
const activity = (name, place, price, colors, img) =>
  ({ name, place, price, colors, img });
const pack = (name, length, price, colors, img) =>
  ({ name, length, price, colors, img });

const DESTINATIONS = [
  dest("Paris", "France", "City", 4.8, 420000, "#f0a868,#4a5d9a", "paris"),
  dest("Dubai", "UAE", "City", 4.7, 480000, "#6fb1d6,#27406e", "dubai"),
  dest("Tokyo", "Japan", "City", 4.6, 780000, "#e58fa3,#3b3f7a", "tokyo"),
  dest("Kyoto", "Japan", "Culture", 4.8, 790000, "#e08a5a,#7a3a2b", "kyoto"),
  dest("Rome", "Italy", "Culture", 4.7, 560000, "#e3b08a,#5a4a78", "rome"),
  dest("Santorini", "Greece", "Beach", 4.9, 690000, "#8fd0f0,#2255a4", "santorini"),
  dest("Positano", "Italy", "Beach", 4.8, 640000, "#e4a24c,#5a3b7a", "positano"),
  dest("Cinque Terre", "Italy", "Beach", 4.7, 600000, "#5ed0c4,#c0452f", "cinque-terre"),
  dest("Dolomites", "Italy", "Nature", 4.8, 620000, "#7fc08b,#24505e", "dolomites"),
  dest("Mount Fuji", "Japan", "Nature", 4.7, 800000, "#c9a0d8,#3b3f7a", "mount-fuji"),
  dest("Lake Como", "Italy", "Nature", 4.8, 650000, "#7fb0d8,#c04a7a", "lake-como"),
  dest("Pisa", "Italy", "Culture", 4.5, 560000, "#8fb0e0,#c9a24e", "pisa"),
  dest("Osaka", "Japan", "Culture", 4.6, 770000, "#9ad0c0,#2c5a6b", "osaka"),
  dest("Doha", "Qatar", "City", 4.5, 430000, "#2a3a6a,#0b1230", "doha"),
  dest("London", "UK", "City", 4.6, 420000, "#9aa7bd,#3a4663", "london"),
  dest("Singapore", "Singapore", "City", 4.8, 760000, "#e0708a,#2a2f6a", "singapore"),
  dest("Cape Town", "South Africa", "Nature", 4.7, 540000, "#7fc08b,#24505e", "cape-town"),
  dest("Rio de Janeiro", "Brazil", "City", 4.7, 820000, "#7fb0d8,#2f7a4b", "rio"),
  dest("Zermatt", "Switzerland", "Nature", 4.9, 740000, "#8fb8e0,#c0392b", "zermatt"),
  dest("Swiss Alps", "Switzerland", "Nature", 4.8, 730000, "#7fc08b,#2b6cb0", "swiss-alps"),
  dest("Beijing", "China", "Culture", 4.6, 830000, "#8fb87f,#5a4a3a", "beijing"),
  dest("Maldives", "Maldives", "Beach", 4.9, 880000, "#6fe0d6,#146b9c", "maldives"),
];

const HOTELS = [
  hotel("Atrium Grand Hotel", "City centre", 320000, 4.7, "#b7a58a,#3e4a63", "atrium-grand"),
  hotel("Monarque Hotel", "Da Nang", 150000, 4.6, "#e3b08a,#5a4a78", "monarque"),
  hotel("Pyramids View Hotel", "Giza", 180000, 4.5, "#e0a050,#2a4a8a", "pyramids-view"),
  hotel("Lusail Towers Hotel", "Doha", 410000, 4.8, "#8fd0f0,#2255a4", "lusail-towers"),
  hotel("Skyline Tower Hotel", "City centre", 210000, 4.5, "#1f3a8a,#0d1b4d", "skyline-tower"),
];

const ACTIVITIES = [
  activity("Eiffel terrace lunch", "Paris", 45000, "#e3b08a,#5a4a78", "paris"),
  activity("Seine evening cruise", "Paris", 38000, "#2a3a6a,#c9a24e", "seine-night"),
  activity("Seafront sunset dinner", "Coast", 40000, "#e4a24c,#2c6b5b", "seafront-dinner"),
  activity("Fushimi Inari walk", "Kyoto", 20000, "#e08a5a,#7a3a2b", "fushimi-inari"),
  activity("Matterhorn train ride", "Zermatt", 65000, "#8fb8e0,#c0392b", "zermatt"),
  activity("Great Wall hike", "Beijing", 55000, "#8fb87f,#5a4a3a", "beijing"),
  activity("Museum of the Future", "Dubai", 25000, "#a9a0d8,#3b3f7a", "dubai"),
  activity("Old town pub night", "Europe", 30000, "#c9a24e,#3a2b1f", "old-town-pub"),
];

const PACKAGES = [
  pack("Japan in Bloom", "8 days", 1450000, "#e58fa3,#3b3f7a", "mount-fuji"),
  pack("Italian Coast", "7 days", 1180000, "#e4a24c,#5a3b7a", "positano"),
  pack("Greek Islands", "6 days", 980000, "#8fd0f0,#2255a4", "santorini"),
  pack("Swiss Rail Escape", "6 days", 1290000, "#8fb8e0,#c0392b", "swiss-alps"),
  pack("Maldives Escape", "5 days", 1350000, "#6fe0d6,#146b9c", "maldives"),
];

const CATEGORIES = ["All", "Beach", "City", "Culture", "Nature"];

// Home page featured destinations (first one is shown large)
const FEATURED = ["Paris", "Dubai", "London", "Tokyo", "Santorini"];

const NAV_LINKS = [
  ["Home", "home"], ["Explore", "explore"], ["Destinations", "destinations"],
  ["Flights", "flights"], ["Hotels", "hotels"], ["Activities", "activities"],
  ["Packages", "packages"], ["Account", "account"], ["Help", "help"],
];

const POPULAR_ROUTES = [
  { route: "Lagos → Paris", price: 420000, dep: "09:10", arr: "15:25" },
  { route: "Lagos → Dubai", price: 480000, dep: "23:40", arr: "06:30" },
  { route: "Lagos → Tokyo", price: 780000, dep: "22:00", arr: "05:15" },
  { route: "Lagos → London", price: 420000, dep: "09:10", arr: "15:25" },
];

// Fake flights shown on the results page. factor scales the base price.
const FLIGHT_TEMPLATES = [
  { airline: "Skyline Air", dep: "07:05", hours: 6.5, stops: 0, factor: 1 },
  { airline: "Meridian", dep: "09:40", hours: 8, stops: 1, factor: 0.88 },
  { airline: "Harbor Jet", dep: "13:15", hours: 6.8, stops: 0, factor: 1.12 },
  { airline: "Nova Airways", dep: "18:30", hours: 10.5, stops: 1, factor: 0.8 },
  { airline: "Atlas Air", dep: "22:10", hours: 7, stops: 0, factor: 1.05 },
  { airline: "Skyline Air", dep: "23:55", hours: 9.2, stops: 1, factor: 0.92 },
];

// factor multiplies the hotel's nightly price
const ROOM_TYPES = [
  { name: "Standard Room", details: "1 queen bed · 22 m²", factor: 1 },
  { name: "Deluxe Room", details: "1 king bed · 30 m² · city view", factor: 1.35 },
  { name: "Suite", details: "Separate lounge · 48 m²", factor: 1.9 },
];

const SAMPLE_REVIEWS = [
  { name: "Ada O.", rating: 5, text: "Quiet room, quick check-in and a good breakfast." },
  { name: "Marcus T.", rating: 4, text: "Great location. The pool gets busy at weekends." },
  { name: "Lena K.", rating: 5, text: "Staff were helpful with a late checkout." },
];

// =============================================================
// 3. STATE
// Everything the pages need to remember lives in this one object.
// =============================================================
const state = {
  category: "All",            // filter on Explore and Destinations
  sort: "rating",             // sort on Destinations
  maxPrice: 1000000,          // price slider on Hotels
  search: null,
  prefillTo: null,            // destination clicked on a card, shown in the search form               // last flight search { from, to, depart, back }
  flightSort: "price",        // sort on flight results
  trip: { title: "Paris, France", price: 482000 }, // what checkout shows
  hotelIndex: 0,              // hotel currently open
  hotelTab: "overview",       // overview | rooms | reviews
  reviews: {},                // reviews posted this session, by hotel index
  bookingRef: null,           // set after payment
};

// =============================================================
// 4. HELPERS
// =============================================================
const $ = (selector) => document.querySelector(selector);

const naira = (n) => "₦" + n.toLocaleString("en-NG");

// Removes characters that could break the HTML we build from typed text.
const clean = (text) => text.replace(/[<>&"]/g, "");

const pad = (n) => String(n).padStart(2, "0");

const stars = (rating) => "★".repeat(rating) + "☆".repeat(5 - rating);

// CSS background for a card: the photo if we have one, else a gradient.
function photoStyle(colors, img) {
  if (img && IMG[img]) {
    return `background:linear-gradient(0deg,rgba(0,0,0,.45),rgba(0,0,0,0) 55%),url(${IMG[img]}) center/cover`;
  }
  return `background:linear-gradient(160deg,${colors})`;
}

// The .ph-wrap clips the photo so it can zoom on hover.
const photo = (colors, label, img) =>
  `<div class="ph-wrap"><div class="ph" style="${photoStyle(colors, img)}">${label}</div></div>`;

// =============================================================
// 5. COMPONENTS
// Small pieces of HTML used by more than one page.
// =============================================================
function hero(title, subtitle, { small = false, img = null } = {}) {
  const style = img
    ? ` style="background:linear-gradient(rgba(13,33,80,.72),rgba(13,33,80,.3)),url(${IMG[img]}) center 40%/cover"`
    : "";
  return `
    <div class="hero${small ? " sm" : ""}"${style}>
      <div class="wrap"><h1>${title}</h1><p>${subtitle}</p></div>
    </div>`;
}

function destinationCard(d) {
  return `
    <a class="card" href="#flights" data-dest="${d.name}">
      ${photo(d.colors, "", d.img)}
      <div class="b">
        <div class="line"><h3>${d.name}</h3><span class="tag">from ${naira(d.price)}</span></div>
        <small>${d.country} · ★ ${d.rating}</small>
      </div>
    </a>`;
}

// A card for an activity or package that goes straight to checkout.
function bookableCard(item, subtitle) {
  return `
    <a class="card" href="#checkout" data-trip="${item.name}" data-price="${item.price}">
      ${photo(item.colors, "", item.img)}
      <div class="b">
        <div class="line"><h3>${item.name}</h3><span class="tag">from ${naira(item.price)}</span></div>
        <small>${subtitle}</small>
      </div>
    </a>`;
}

function categoryChips() {
  return CATEGORIES.map((c) =>
    `<button class="chip${state.category === c ? " on" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
}

// inline = true: just the form (used inside the home page layout).
// inline = false: wrapped in .wrap for full-width pages.
function flightSearchForm(inline = false) {
  const q = state.search || {};
  const from = q.from || "Lagos (LOS)";
  const to = state.prefillTo || q.to || "Dubai (DXB)";
  const form = `
    <div class="search"><div class="row">
      <div><label>From</label><input id="from" value="${from}"></div>
      <div><label>To</label><input id="to" value="${to}"></div>
      <div><label>Depart</label><input type="date" id="depart" value="${q.depart || ""}"></div>
      <div><label>Return</label><input type="date" id="back" value="${q.back || ""}"></div>
      <button class="btn" data-act="search">Search flights</button>
    </div></div>`;
  return inline ? form : `<div class="wrap">${form}</div>`;
}

// =============================================================
// 6. PAGES
// One function per page. Each returns the HTML for <main>.
// =============================================================
const pages = {
  home() {
    return `
    <section class="landing"><div class="wrap landing-grid">
      <div>
        <p class="eyebrow">Flights, hotels and trips, priced in naira</p>
        <h1>Where to <em>next?</em></h1>
        <p class="lede">Pick a place, see the price in naira, and book it in one sitting.</p>
        ${flightSearchForm(true)}
      </div>
      <div class="landing-photos">
        <div class="arch" style="${photoStyle("#8fd0f0,#2255a4", "santorini")}"></div>
        <div class="arch small" style="${photoStyle("#e08a5a,#7a3a2b", "kyoto")}"></div>
      </div>
    </div></section>
    <section><div class="wrap">
      <div class="head"><h2>Popular destinations</h2><a href="#destinations">View all →</a></div>
      <div class="grid feature">${FEATURED.map((name) => DESTINATIONS.find((d) => d.name === name)).filter(Boolean).map(destinationCard).join("")}</div>
    </div></section>
    <section class="statement"><div class="wrap">
      <p>Leaving from Lagos? Every price starts in naira, taxes included, and a real person answers when you call.</p>
    </div></section>`;
  },

  explore() {
    const list = DESTINATIONS.filter((d) => state.category === "All" || d.type === state.category);
    return hero("Explore the world", "Pick a kind of trip and see where it takes you.", { small: true })
      + `<div class="wrap">
           <div class="chips">${categoryChips()}</div>
           <div class="grid">${list.map(destinationCard).join("")}</div>
         </div>`;
  },

  destinations() {
    const list = DESTINATIONS.filter((d) => state.category === "All" || d.type === state.category);
    list.sort((a, b) =>
      state.sort === "rating" ? b.rating - a.rating
      : state.sort === "price" ? a.price - b.price
      : a.name.localeCompare(b.name));
    const option = (value, label) =>
      `<option value="${value}"${state.sort === value ? " selected" : ""}>${label}</option>`;
    return hero("Destinations", "Places to start with.", { small: true })
      + `<div class="wrap"><div class="two">
           <div class="box">
             <b>Type</b><div class="chips">${categoryChips()}</div>
             <label>Sort by</label>
             <select data-sort>
               ${option("rating", "Top rated")}${option("price", "Lowest price")}${option("name", "Name")}
             </select>
           </div>
           <div>
             <h3 style="margin-bottom:12px">${list.length} destinations</h3>
             <div class="grid">${list.map(destinationCard).join("")}</div>
           </div>
         </div></div>`;
  },

  flights() {
    const routes = POPULAR_ROUTES.map((r) => `
      <div class="box item">
        <div><b>${r.route}</b><div class="mute">${r.dep} – ${r.arr} · 1 traveller</div></div>
        <div>
          <span class="price">${naira(r.price)}</span>
          <a class="btn" href="#checkout" data-trip="${r.route}" data-price="${r.price}">Select</a>
        </div>
      </div>`).join("");
    return hero("Book your flight", "Search a route, pick a fare, check out.", { small: true })
      + flightSearchForm()
      + `<section><div class="wrap">
           <div class="head"><h2>Popular routes</h2></div>
           <div class="list">${routes}</div>
         </div></section>`;
  },

  results() {
    const q = state.search || { from: "Lagos (LOS)", to: "Dubai (DXB)", depart: "", back: "" };

    // Use the price of the matching destination, or a default.
    const match = DESTINATIONS.find((d) => q.to.toLowerCase().includes(d.name.toLowerCase()));
    const basePrice = match ? match.price : 480000;

    const flights = FLIGHT_TEMPLATES.map((f) => {
      const total = Number(f.dep.slice(0, 2)) * 60 + Number(f.dep.slice(3)) + Math.round(f.hours * 60);
      return {
        airline: f.airline,
        dep: f.dep,
        arr: `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`,
        hours: f.hours,
        stops: f.stops,
        price: Math.round((basePrice * f.factor) / 1000) * 1000,
      };
    });

    flights.sort((a, b) =>
      state.flightSort === "hours" ? a.hours - b.hours
      : state.flightSort === "time" ? a.dep.localeCompare(b.dep)
      : a.price - b.price);

    const sorts = [["price", "Cheapest"], ["hours", "Fastest"], ["time", "Earliest"]];
    const title = `${q.from} → ${q.to}`;
    return `<div class="wrap"><section>
      <div class="head">
        <div>
          <h2>${title}</h2>
          <span class="mute">${q.depart || "Any date"}${q.back ? " – " + q.back : ""} · 1 traveller · ${flights.length} flights</span>
        </div>
        <a href="#flights">Change search</a>
      </div>
      <div class="chips">
        ${sorts.map(([key, label]) =>
          `<button class="chip${state.flightSort === key ? " on" : ""}" data-fs="${key}">${label}</button>`).join("")}
      </div>
      <div class="list">
        ${flights.map((f) => `
          <div class="box item">
            <div>
              <b>${f.dep} → ${f.arr}</b> <span class="mute">${f.airline}</span>
              <div class="mute">${f.hours} h · ${f.stops ? "1 stop" : "Direct"}</div>
            </div>
            <div>
              <span class="price">${naira(f.price)}</span>
              <a class="btn" href="#checkout" data-trip="${title} (${f.dep})" data-price="${f.price}">Select</a>
            </div>
          </div>`).join("")}
      </div>
      <p class="mute" style="font-size:13px">Sample results for the portfolio demo, not live fares.</p>
    </section></div>`;
  },

  hotels() {
    const shown = HOTELS.map((h, i) => ({ h, i })).filter(({ h }) => h.price <= state.maxPrice);
    return hero("Hotels", "Stay in comfort, anywhere.", { small: true })
      + `<div class="wrap"><div class="two">
           <div class="box">
             <label>Max price per night: <b>${naira(state.maxPrice)}</b></label>
             <input type="range" min="100000" max="1000000" step="50000" value="${state.maxPrice}" data-maxprice>
           </div>
           <div class="grid">
             ${shown.map(({ h, i }) => `
               <a class="card" href="#hotel/${i}">
                 ${photo(h.colors, h.city, h.img)}
                 <div class="b"><b>${h.name}</b> <small>★ ${h.rating}</small><br>
                 <b>${naira(h.price)}</b> <small>/ night</small></div>
               </a>`).join("")}
             ${shown.length ? "" : `<p class="mute">No hotels under that price.</p>`}
           </div>
         </div></div>`;
  },

  hotel(index) {
    const h = HOTELS[index];
    return `
      <div class="ph" style="height:260px;font-size:32px;${photoStyle(h.colors, h.img)}">${h.name}</div>
      <div class="wrap"><section>
        <div class="two" style="grid-template-columns:1fr 260px">
          <div>
            <h2>${h.name}</h2>
            <p class="mute">${h.city} · ★ ${h.rating}</p>
            <div class="tabs">${hotelTabButtons()}</div>
            ${hotelTabContent(h)}
          </div>
          <div class="box">
            <div class="price">${naira(h.price)}</div>
            <div class="mute">per night</div><br>
            <a class="btn" href="#checkout" data-trip="${h.name}" data-price="${h.price}">Book now</a>
          </div>
        </div>
      </section></div>`;
  },

  activities() {
    return hero("Activities", "Things to do when you land.", { small: true })
      + `<div class="wrap"><section><div class="grid">
           ${ACTIVITIES.map((a) => bookableCard(a, a.place)).join("")}
         </div></section></div>`;
  },

  packages() {
    return hero("Travel packages", "Flights, stay and extras in one price.", { small: true })
      + `<div class="wrap"><section><div class="grid">
           ${PACKAGES.map((p) => bookableCard(p, p.length)).join("")}
         </div></section></div>`;
  },

  checkout() {
    return `<div class="wrap"><section>
      <div class="steps"><b>1 Details</b> › 2 Payment › 3 Confirmation</div>
      <div class="two" style="grid-template-columns:1fr 280px">
        <div class="box">
          <h3>Passenger details</h3><br>
          <label>Full name</label><input id="name" placeholder="John Doe"><br><br>
          <label>Email</label><input id="email" type="email" placeholder="john@example.com"><br><br>
          <label>Phone</label><input id="phone" placeholder="+234 801 234 5678"><br><br>
          <button class="btn" data-act="pay">Continue to payment</button>
        </div>
        <div class="box">
          <b>Trip summary</b>
          <p>${state.trip.title}</p>
          <div class="price">${naira(state.trip.price)}</div>
          <small class="mute">Total, taxes included</small>
        </div>
      </div>
    </section></div>`;
  },

  payment() {
    const methods = ["Card", "Bank transfer", "USSD", "Paystack"];
    return `<div class="wrap"><section style="max-width:560px">
      <div class="steps">1 Details › <b>2 Payment</b> › 3 Confirmation</div>
      <h3 style="margin-bottom:12px">Choose payment method</h3>
      ${methods.map((m, i) =>
        `<label class="opt"><input type="radio" name="method"${i ? "" : " checked"}>${m}</label>`).join("")}
      <br>
      <button class="btn" data-act="done" style="width:100%">Pay ${naira(state.trip.price)}</button>
      <p class="mute" style="font-size:13px">Demo only. No real payment is taken. Hook up Paystack or Flutterwave here.</p>
    </section></div>`;
  },

  confirmation() {
    return `<div class="wrap"><section style="text-align:center;max-width:520px;margin:auto">
      <div class="ok">✓</div>
      <h2>Booking confirmed</h2>
      <p class="mute">A confirmation email is on its way.</p>
      <div class="box">Reference<br>
        <b style="font-size:22px">${state.bookingRef || "AMN000000"}</b><br>
        <small class="mute">${state.trip.title}</small>
      </div><br>
      <a class="btn" href="#account">View my bookings</a>
      <a class="btn ghost" href="#home">Back home</a>
    </section></div>`;
  },

  account() {
    const stats = [["Bookings", state.bookingRef ? 2 : 1], ["Upcoming trips", 1], ["Reviews", 0]];
    return `<div class="wrap"><section>
      <h2>Welcome back, John</h2>
      <p class="mute">Your travel summary.</p>
      <div class="row" style="margin:14px 0">
        ${stats.map(([label, n]) => `<div class="box"><div class="stat">${n}</div>${label}</div>`).join("")}
      </div>
      <h3>Upcoming trip</h3>
      <div class="box item" style="margin-top:10px">
        <div><b>Paris, France</b><div class="mute">Dec 18 – Dec 21 · 1 traveller</div></div>
        <a class="btn ghost" href="#destinations">View details</a>
      </div>
    </section></div>`;
  },

  help() {
    return hero("Help and contact", "We reply within a day.", { small: true })
      + `<div class="wrap"><section class="two" style="grid-template-columns:1fr 1fr">
           <div>
             <h3>FAQs</h3>
             <details><summary>Can I change my booking?</summary>
               <p class="mute">Yes, from My Bookings up to 24 hours before departure.</p></details>
             <details><summary>Which payments do you take?</summary>
               <p class="mute">Card, bank transfer, USSD and Paystack.</p></details>
             <details><summary>Is this a real service?</summary>
               <p class="mute">No, it is a portfolio project.</p></details>
           </div>
           <div class="box">
             <h3>Contact us</h3><br>
             <label>Email</label><input placeholder="you@example.com"><br><br>
             <label>Message</label><input placeholder="How can we help?"><br><br>
             <button class="btn" data-act="message">Send</button>
           </div>
         </section></div>`;
  },
};

// ----- Hotel page: tabs (Overview / Rooms / Reviews) -----
function hotelTabButtons() {
  const tabs = [["overview", "Overview"], ["rooms", "Rooms"], ["reviews", "Reviews"]];
  return tabs.map(([key, label]) =>
    `<button class="chip${state.hotelTab === key ? " on" : ""}" data-tab="${key}">${label}</button>`
  ).join("");
}

function hotelTabContent(h) {
  if (state.hotelTab === "rooms") {
    return `<div class="list" style="margin-top:12px">
      ${ROOM_TYPES.map((room) => {
        const price = Math.round((h.price * room.factor) / 1000) * 1000;
        return `
          <div class="box item">
            <div><b>${room.name}</b><div class="mute">${room.details}</div></div>
            <div>
              <b>${naira(price)}</b>
              <a class="btn" href="#checkout" data-trip="${h.name} – ${room.name}" data-price="${price}">Select</a>
            </div>
          </div>`;
      }).join("")}
    </div>`;
  }

  if (state.hotelTab === "reviews") {
    const all = (state.reviews[state.hotelIndex] || []).concat(SAMPLE_REVIEWS);
    return `
      <div class="box" style="margin:12px 0">
        <b style="font-size:26px">${h.rating}</b>
        <span class="mute">/ 5 · ${all.length} reviews (sample content)</span>
      </div>
      <div class="list">
        ${all.map((r) => `
          <div class="box">
            <b>${r.name}</b> <span style="color:#d98a00">${stars(r.rating)}</span>
            <div class="mute">${r.text}</div>
          </div>`).join("")}
      </div>
      <div class="box" style="margin-top:12px">
        <b>Write a review</b><br><br>
        <div class="row">
          <div><label>Name</label><input id="review-name" placeholder="Your name"></div>
          <div><label>Rating</label>
            <select id="review-rating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select>
          </div>
        </div><br>
        <label>Review</label><input id="review-text" placeholder="How was your stay?"><br><br>
        <button class="btn" data-act="review">Post review</button>
      </div>`;
  }

  // overview
  const amenities = ["Free Wi-Fi", "Pool", "Restaurant", "Gym"];
  return `<p>Full-service hotel with a pool, restaurant and gym. Replace this with the real description.</p>
    <div class="chips">${amenities.map((a) => `<span class="chip">${a}</span>`).join("")}</div>`;
}

// =============================================================
// 7. ROUTING
// The page comes from the URL hash: #home, #hotel/2, #results ...
// render() finds the page function, fills <main>, updates the nav.
// =============================================================
function render(keepScroll = false) {
  const [name, param] = (location.hash || "#home").slice(1).split("/");
  const current = pages[name] ? name : "home";

  if (current === "hotel") {
    const index = HOTELS[Number(param)] ? Number(param) : 0;
    if (state.hotelIndex !== index) {      // new hotel: start on Overview
      state.hotelIndex = index;
      state.hotelTab = "overview";
    }
    $("#app").innerHTML = pages.hotel(index);
  } else {
    $("#app").innerHTML = pages[current]();
  }

  $("#nav").innerHTML = NAV_LINKS.map(([label, key]) =>
    `<a href="#${key}"${key === current ? ' class="on"' : ""}>${label}</a>`
  ).join("");

  if (!keepScroll) window.scrollTo(0, 0);
}

// =============================================================
// 8. EVENTS
// One click listener handles every button. Elements describe what
// they do with data- attributes (data-cat, data-tab, data-act ...).
// =============================================================
const actions = {
  // Flight search form -> results page
  search() {
    state.search = {
      from: clean($("#from").value),
      to: clean($("#to").value),
      depart: clean($("#depart").value),
      back: clean($("#back").value),
    };
    state.prefillTo = null;
    location.hash = "#results";
  },

  // Checkout form -> payment page
  pay() {
    if (!$("#name").value || !$("#email").value) {
      alert("Please add your name and email.");
      return;
    }
    location.hash = "#payment";
  },

  // Payment page -> confirmation page
  done() {
    state.bookingRef = "AMN" + Math.floor(100000 + Math.random() * 900000);
    location.hash = "#confirmation";
  },

  message(button) {
    button.textContent = "Sent (demo)";
  },

  // Post a review on the open hotel (kept in memory only)
  review() {
    const text = clean($("#review-text").value);
    if (!text) {
      alert("Write a short review first.");
      return;
    }
    const list = (state.reviews[state.hotelIndex] = state.reviews[state.hotelIndex] || []);
    list.unshift({
      name: clean($("#review-name").value) || "Guest",
      rating: Number($("#review-rating").value),
      text,
    });
    render(true);
  },
};

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-trip], [data-dest], [data-cat], [data-fs], [data-tab], [data-act]");
  if (!el) return;
  const d = el.dataset;

  if (d.trip) state.trip = { title: d.trip, price: Number(d.price) };
  if (d.dest) state.prefillTo = d.dest;
  if (d.cat) { state.category = d.cat; render(true); }
  if (d.fs) { state.flightSort = d.fs; render(true); }
  if (d.tab) { state.hotelTab = d.tab; render(true); }
  if (d.act && actions[d.act]) actions[d.act](el);
});

// Hotel price slider
document.addEventListener("input", (e) => {
  if (e.target.matches("[data-maxprice]")) {
    state.maxPrice = Number(e.target.value);
    render(true);
    $("[data-maxprice]").focus();
  }
});

// Destinations sort dropdown
document.addEventListener("change", (e) => {
  if (e.target.matches("[data-sort]")) {
    state.sort = e.target.value;
    render(true);
  }
});

window.addEventListener("hashchange", () => render());
render();
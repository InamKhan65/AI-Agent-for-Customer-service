import streamlit as st

# ─── Page Config ────────────────────────────────────────────────────────────
st.set_page_config(
    page_title="TKR Restaurants | Menu",
    page_icon="🍽️",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ─── Global CSS ─────────────────────────────────────────────────────────────
st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap');

/* ── Root variables ── */
:root {
    --gold:    #C9A84C;
    --gold-lt: #E8C97A;
    --dark:    #0F0F0F;
    --surface: #1A1A1A;
    --card:    #222222;
    --border:  #2E2E2E;
    --text:    #F0EAD6;
    --muted:   #9A9080;
    --red:     #C0392B;
}

/* ── Base reset ── */
html, body, [class*="st-"] {
    font-family: 'Lato', sans-serif !important;
    background-color: var(--dark) !important;
    color: var(--text) !important;
}

.main, .block-container {
    background-color: var(--dark) !important;
    padding-top: 0 !important;
}

/* ── Hero banner ── */
.hero {
    background: linear-gradient(135deg, #0a0a0a 0%, #1c1407 50%, #0a0a0a 100%);
    border-bottom: 1px solid var(--border);
    padding: 48px 40px 36px;
    text-align: center;
    position: relative;
    overflow: hidden;
}
.hero::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 0%, rgba(201,168,76,0.12) 0%, transparent 70%);
    pointer-events: none;
}
.hero-tag {
    font-family: 'Lato', sans-serif;
    font-size: 11px;
    letter-spacing: 5px;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 12px;
}
.hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 52px;
    font-weight: 700;
    color: var(--text);
    margin: 0 0 8px;
    line-height: 1.1;
}
.hero-title span { color: var(--gold); }
.hero-sub {
    font-size: 14px;
    color: var(--muted);
    letter-spacing: 2px;
    text-transform: uppercase;
}
.divider {
    width: 60px; height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    margin: 16px auto;
}

/* ── Category pills ── */
.cat-bar {
    display: flex; gap: 10px; flex-wrap: wrap;
    padding: 24px 0 12px;
    justify-content: center;
}
.cat-pill {
    display: inline-block;
    padding: 8px 22px;
    border: 1px solid var(--border);
    border-radius: 30px;
    font-size: 13px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    cursor: pointer;
    background: var(--card);
    color: var(--muted);
    transition: all .2s;
    text-decoration: none;
}
.cat-pill.active, .cat-pill:hover {
    border-color: var(--gold);
    color: var(--gold);
    background: rgba(201,168,76,0.08);
}

/* ── Section heading ── */
.section-heading {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    color: var(--text);
    margin: 32px 0 4px;
}
.section-line {
    width: 40px; height: 2px;
    background: var(--gold);
    margin-bottom: 24px;
}

/* ── Menu card ── */
.menu-card {
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    transition: transform .2s, border-color .2s;
    height: 100%;
}
.menu-card:hover {
    transform: translateY(-4px);
    border-color: var(--gold);
}
.card-img {
    width: 100%;
    aspect-ratio: 4/3;
    object-fit: cover;
    display: block;
}
.card-img-placeholder {
    width: 100%; aspect-ratio: 4/3;
    background: linear-gradient(135deg, #2a2010 0%, #1a1a1a 100%);
    display: flex; align-items: center; justify-content: center;
    font-size: 48px;
}
.card-body {
    padding: 16px 18px 18px;
}
.card-title {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    color: var(--text);
    margin: 0 0 6px;
}
.card-desc {
    font-size: 13px;
    color: var(--muted);
    margin: 0 0 14px;
    line-height: 1.55;
}
.card-footer {
    display: flex; align-items: center; justify-content: space-between;
}
.card-price {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    color: var(--gold);
}
.badge-hot {
    background: var(--red);
    color: #fff;
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 20px;
}
.badge-new {
    background: var(--gold);
    color: var(--dark);
    font-size: 10px;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 2px 8px;
    border-radius: 20px;
}

/* ── Sidebar cart ── */
section[data-testid="stSidebar"] {
    background: var(--surface) !important;
    border-right: 1px solid var(--border) !important;
}
.cart-title {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    color: var(--gold);
    margin-bottom: 4px;
}
.cart-item {
    display: flex; justify-content: space-between; align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid var(--border);
    font-size: 13px;
}
.cart-item-name { color: var(--text); max-width: 60%; }
.cart-item-price { color: var(--gold); font-weight: 700; }
.cart-total {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    color: var(--text);
    margin-top: 16px;
    display: flex; justify-content: space-between;
}
.cart-total span { color: var(--gold); }

/* ── Streamlit overrides ── */
.stButton > button {
    background: linear-gradient(135deg, var(--gold) 0%, #b8943e 100%) !important;
    color: var(--dark) !important;
    border: none !important;
    border-radius: 6px !important;
    font-family: 'Lato', sans-serif !important;
    font-size: 12px !important;
    letter-spacing: 1.5px !important;
    text-transform: uppercase !important;
    font-weight: 700 !important;
    padding: 8px 20px !important;
    transition: opacity .2s !important;
}
.stButton > button:hover { opacity: 0.85 !important; }

.stSelectbox > div > div {
    background: var(--card) !important;
    border-color: var(--border) !important;
    color: var(--text) !important;
}
.stRadio > div { gap: 8px !important; }
label[data-testid="stWidgetLabel"] { color: var(--muted) !important; font-size: 12px !important; }

/* hide default streamlit footer */
footer { visibility: hidden; }
</style>
""", unsafe_allow_html=True)

# ─── Data ───────────────────────────────────────────────────────────────────
MENU = {
    "Starters": [
        {"name": "Crispy Pakora Platter",    "price": 650,  "desc": "Assorted vegetable fritters with mint chutney & tamarind dip.", "emoji": "🫘", "badge": "popular"},
        {"name": "Seekh Kebab (4 pcs)",      "price": 890,  "desc": "Minced beef skewers with house spice blend, served sizzling.", "emoji": "🍢", "badge": "hot"},
        {"name": "Shami Kebab Duo",          "price": 750,  "desc": "Slow-cooked lentil & lamb patties with raita and sliced onion.", "emoji": "🥩", "badge": None},
        {"name": "Peshwari Chopan Chops",    "price": 1100, "desc": "Tender lamb chops marinated overnight in yogurt & mountain spices.", "emoji": "🍖", "badge": "new"},
    ],
    "Mains": [
        {"name": "Chicken Karahi",           "price": 1350, "desc": "Slow-cooked tomato-based karahi with house-blended spices & fresh ginger.", "emoji": "🍛", "badge": "popular"},
        {"name": "Mutton Nihari",            "price": 1600, "desc": "Slow-braised shank in rich nihari masala, topped with fried onion.", "emoji": "🥘", "badge": "hot"},
        {"name": "TKR Signature Biryani",    "price": 1250, "desc": "Dum-cooked basmati rice layered with premium cut mutton & saffron.", "emoji": "🫕", "badge": "new"},
        {"name": "Daal Makhani",             "price": 780,  "desc": "Black lentils slow-cooked overnight, finished with cream & butter.", "emoji": "🫙", "badge": None},
        {"name": "Grilled Pomfret",          "price": 1800, "desc": "Whole pomfret marinated in tandoori masala, served with rumali roti.", "emoji": "🐟", "badge": None},
        {"name": "Peshwari Namkeen Karahi",  "price": 1450, "desc": "Lamb karahi in the Khyber tradition — salt, pepper, and pure technique.", "emoji": "🍲", "badge": "popular"},
    ],
    "Breads": [
        {"name": "Tandoori Roti (2 pcs)",    "price": 120,  "desc": "Classic whole-wheat bread fresh from the clay oven.",   "emoji": "🫓", "badge": None},
        {"name": "Peshwari Naan",            "price": 180,  "desc": "Leavened bread baked in the tandoor, rich and pillowy.",  "emoji": "🫓", "badge": "popular"},
        {"name": "Chapli Paratha",           "price": 160,  "desc": "Layered flaky paratha, best paired with any karahi.",    "emoji": "🫓", "badge": None},
        {"name": "Cheese Naan",             "price": 250,  "desc": "Stuffed with molten cheese and herbs. Kids' favourite.",  "emoji": "🫓", "badge": "new"},
    ],
    "Desserts": [
        {"name": "Gulab Jamun (4 pcs)",      "price": 320,  "desc": "Soft milk-solid dumplings soaked in rose-cardamom syrup.", "emoji": "🍡", "badge": None},
        {"name": "Phirni",                   "price": 280,  "desc": "Ground rice pudding set in earthen cups with pistachio.", "emoji": "🍮", "badge": "popular"},
        {"name": "Shahi Tukda",              "price": 360,  "desc": "Fried bread soaked in condensed milk and garnished with silver leaf.", "emoji": "🍞", "badge": "new"},
    ],
    "Drinks": [
        {"name": "Rooh Afza Sharbat",        "price": 180,  "desc": "Classic chilled rose drink with a touch of basil seeds.",  "emoji": "🥤", "badge": None},
        {"name": "Mango Lassi",              "price": 220,  "desc": "Fresh mango blended with thick yogurt and a hint of cardamom.", "emoji": "🥭", "badge": "popular"},
        {"name": "Kehwa Green Tea",          "price": 160,  "desc": "Traditional Kashmiri green tea with saffron and almonds.", "emoji": "🍵", "badge": None},
    ],
}

# ─── Session state ───────────────────────────────────────────────────────────
if "cart" not in st.session_state:
    st.session_state.cart = {}  # { item_name: {"price": int, "qty": int} }

def add_to_cart(name, price):
    if name in st.session_state.cart:
        st.session_state.cart[name]["qty"] += 1
    else:
        st.session_state.cart[name] = {"price": price, "qty": 1}

def remove_from_cart(name):
    if name in st.session_state.cart:
        if st.session_state.cart[name]["qty"] > 1:
            st.session_state.cart[name]["qty"] -= 1
        else:
            del st.session_state.cart[name]

# ─── Sidebar – Cart ──────────────────────────────────────────────────────────
with st.sidebar:
    st.markdown('<div class="cart-title">🛒 Your Order</div>', unsafe_allow_html=True)
    st.markdown('<div style="height:4px; background:linear-gradient(90deg,#C9A84C,transparent); margin-bottom:16px; border-radius:2px;"></div>', unsafe_allow_html=True)

    if not st.session_state.cart:
        st.markdown('<p style="color:#9A9080; font-size:13px;">Your cart is empty.<br>Add items from the menu.</p>', unsafe_allow_html=True)
    else:
        total = 0
        for item, info in list(st.session_state.cart.items()):
            line = info["price"] * info["qty"]
            total += line
            col1, col2, col3 = st.columns([6, 2, 2])
            with col1:
                st.markdown(f'<div style="font-size:13px; color:#F0EAD6;">{item}<br><span style="color:#9A9080; font-size:11px;">×{info["qty"]}</span></div>', unsafe_allow_html=True)
            with col2:
                st.markdown(f'<div style="font-size:13px; color:#C9A84C; padding-top:6px;">₨{line:,}</div>', unsafe_allow_html=True)
            with col3:
                if st.button("✕", key=f"rm_{item}"):
                    remove_from_cart(item)
                    st.rerun()

        st.markdown(f"""
        <div class="cart-total">
            <span>Total</span>
            <span>₨{total:,}</span>
        </div>""", unsafe_allow_html=True)
        st.markdown("<br>", unsafe_allow_html=True)
        if st.button("Place Order →", use_container_width=True):
            st.success("✅ Order placed! We'll have it ready shortly.")
            st.session_state.cart = {}

    st.markdown("<br>", unsafe_allow_html=True)
    st.markdown('<p style="color:#9A9080; font-size:11px; letter-spacing:1px; text-transform:uppercase;">Reservation</p>', unsafe_allow_html=True)
    st.text_input("Name", placeholder="Your name", label_visibility="collapsed")
    st.text_input("Phone", placeholder="Phone number", label_visibility="collapsed")
    st.date_input("Date", label_visibility="collapsed")
    if st.button("Book a Table", use_container_width=True):
        st.success("Reservation request sent!")

# ─── Hero ────────────────────────────────────────────────────────────────────
st.markdown("""
<div class="hero">
    <div class="hero-tag">Est. 2005 · Lahore, Pakistan</div>
    <div class="hero-title">TKR <span>Restaurants</span></div>
    <div class="hero-sub">Global Flavors, Local Soul</div>
    <div class="divider"></div>
    <p style="color:#9A9080; font-size:13px; max-width:480px; margin:0 auto; line-height:1.7;">
        From the mountains of Peshawar to the streets of Lahore — 
        every dish tells a story of craft, spice, and tradition.
    </p>
</div>
""", unsafe_allow_html=True)

# ─── Category selector ───────────────────────────────────────────────────────
categories = list(MENU.keys())

st.markdown('<div class="cat-bar">' +
    ''.join(f'<span class="cat-pill">{c}</span>' for c in categories) +
    '</div>', unsafe_allow_html=True)

selected_cat = st.radio(
    "Category",
    categories,
    horizontal=True,
    label_visibility="collapsed"
)

# ─── Search ──────────────────────────────────────────────────────────────────
search = st.text_input("", placeholder="🔍  Search dishes...", label_visibility="collapsed")

# ─── Menu grid ───────────────────────────────────────────────────────────────
st.markdown(f'<div class="section-heading">{selected_cat}</div><div class="section-line"></div>', unsafe_allow_html=True)

items = MENU[selected_cat]
if search:
    items = [i for i in items if search.lower() in i["name"].lower() or search.lower() in i["desc"].lower()]

if not items:
    st.markdown('<p style="color:#9A9080;">No dishes match your search.</p>', unsafe_allow_html=True)
else:
    cols = st.columns(3, gap="large")
    for idx, item in enumerate(items):
        col = cols[idx % 3]
        with col:
            badge_html = ""
            if item["badge"] == "hot":
                badge_html = '<span class="badge-hot">🔥 Hot</span>'
            elif item["badge"] == "new":
                badge_html = '<span class="badge-new">✦ New</span>'
            elif item["badge"] == "popular":
                badge_html = '<span class="badge-hot" style="background:#8B5E2A;">⭐ Popular</span>'

            st.markdown(f"""
            <div class="menu-card">
                <div class="card-img-placeholder">{item['emoji']}</div>
                <div class="card-body">
                    <div class="card-title">{item['name']}</div>
                    <div class="card-desc">{item['desc']}</div>
                    <div class="card-footer">
                        <span class="card-price">₨{item['price']:,}</span>
                        {badge_html}
                    </div>
                </div>
            </div>
            <div style="height:8px;"></div>
            """, unsafe_allow_html=True)

            if st.button(f"Add to Order", key=f"add_{selected_cat}_{idx}"):
                add_to_cart(item["name"], item["price"])
                st.rerun()

# ─── Footer ──────────────────────────────────────────────────────────────────
st.markdown("""
<div style="margin-top: 60px; padding: 32px 0; border-top: 1px solid #2E2E2E; text-align: center;">
    <div style="font-family: 'Playfair Display', serif; font-size: 22px; color: #C9A84C; margin-bottom:8px;">TKR Restaurants</div>
    <div style="color: #9A9080; font-size: 12px; letter-spacing: 2px; text-transform: uppercase;">
        📍 Lahore · Karachi · Islamabad &nbsp;|&nbsp; 📞 042-111-000-TKR
    </div>
    <div style="color: #5A5040; font-size: 11px; margin-top: 12px;">© 2025 TKR Restaurants. All rights reserved.</div>
</div>
""", unsafe_allow_html=True)

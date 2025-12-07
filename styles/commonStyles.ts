// styles/commonStyles.ts
import { Dimensions, StyleSheet } from "react-native";
const { width } = Dimensions.get("window");

export default StyleSheet.create({
  /* =========================
     GLOBAL / LAYOUT
     - pageContainer is used by auth screens
     - container is general page background
     ========================= */
  pageContainer: {
    flex: 1,
    backgroundColor: "#075BB5",
    padding: 28,
    justifyContent: "center",
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },


  /* ===== additional/updated styles to merge into styles/commonStyles.ts ===== */

  /* TOP BAR (inside overlay) */
  topBarRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topBarTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    marginLeft: 8,
    letterSpacing: 0.8,
  },

  iconButton: {
    marginHorizontal: 6,
    padding: 6,
  },
  iconText: {
    color: '#fff',
    fontSize: 18,
  },

  /* notification badge (small green circle) */
  notifBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#2ecc71',
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },

  /* Banner text block inside overlay (left aligned, pushes down from top bar) */
  bannerTextBlock: {
    paddingHorizontal: 18,
    paddingTop: 18,
    // keep text block width restricted so it appears like screenshot
    maxWidth: '60%',
  },

  /* Ensure overlay covers full carousel (use bottom:0) */
  carouselOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0, // changed to cover full carousel
    backgroundColor: 'rgba(0, 55, 115, 0.36)',
  },

  /* ===== end additions ===== */


  /* =========================
     HEADER / CAROUSEL
     - carouselContainer wraps the Swiper/Image hero
     - carouselOverlay contains the left text block (NEW ARRIVALS)
     ========================= */
  carouselContainer: {
    width: "100%",
    backgroundColor: "#000", // fallback while images load
    height: 280, // adjust to match screenshot
  },
  carouselImage: {
    width: width,
    height: "100%",
    resizeMode: "cover",
  },

  /* =========================
     BANNER / HERO TEXT (inside overlay)
     - bannerTitle / bannerSubtitle / shopNow
     ========================= */
  bannerTitle: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "800",
    lineHeight: 42,
    letterSpacing: 0.8,
  },
  bannerSubtitle: {
    color: "rgba(255,255,255,0.9)",
    marginTop: 6,
    fontSize: 14,
  },
  shopNow: {
    color: "#39d283", // green accent similar to screenshot
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
  },

  /* =========================
     CATEGORIES (circular avatars row)
     ========================= */
  categoryContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 20,
  },
  categoryItem: { alignItems: "center" },
  categoryImage: { width: 70, height: 70, borderRadius: 35, backgroundColor: "#eee" },
  categoryLabel: { marginTop: 8, fontSize: 14, fontWeight: "500" },

  /* PROMOTIONAL OFFER — half image / half text (responsive) */
  offerWrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  offerOutline: {
    backgroundColor: '#fff',

    borderWidth: 1,
    borderColor: '#3ddc21ff',        // soft border like screenshot


    overflow: 'hidden',           // ensure children don't overflow rounded corners
  },
  offerCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 140,
  },
  offerImage: {
    width: '50%',                 // left half
    height: '100%',
    resizeMode: 'cover',
    backgroundColor: '#fffefeff',
  },
  offerTextArea: {
    width: '50%',                 // right half
    paddingVertical: 18,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  offerSmallLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#666',
    marginBottom: 6,
  },
  offerPercentBig: {
    fontSize: 44,
    fontWeight: '700',
    color: '#FBC02D',
    lineHeight: 48,
  },
  offerOffText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FBC02D',
    marginTop: -6,
  },
  /* =========================
     TOP SELLINGS / PRODUCT GRID
     ========================= */
  topSellingTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 20,
    marginTop: 10,
    color: "#2850d5ff",
  },
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  productCard: {
    width: "45%",
    backgroundColor: "#fff",
    padding: 10,
    marginVertical: 10,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  productImage: {
    width: 120,
    height: 120,
    // backgroundColor: "#eee",
  },
  productTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  productCount: {
    fontSize: 12,
    color: "#777",
  },

  /* =========================
     PRODUCT DETAIL
     ========================= */
  /* ===== minimal styles for Product Detail top bar, dots, fixed add bar ===== */

  /* top bar inside product image */
  prodTopBar: {
    position: "absolute",
    left: 0,
    right: 0,
    // top padding set inline using safe-area inset
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    zIndex: 5,
  },
  prodTopLeft: { flexDirection: "row", alignItems: "center" },
  prodTopRight: { flexDirection: "row", alignItems: "center" },
  topIconBtn: { padding: 6, marginLeft: 6, marginRight: 6 },
  topIconText: { color: "#333", fontSize: 22 },

  /* image dots */
  imageDotsContainer: {
    position: "absolute",
    bottom: 18,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#fff",
    marginHorizontal: 6,
    opacity: 1,
  },
  dotInactive: { opacity: 0.45 },

  /* heart / bookmark icons */
  heartIcon: { fontSize: 22, color: "#e74c3c", opacity: 0.6 },
  heartIconActive: { opacity: 1 },
  bookmarkIcon: { fontSize: 20 },

  /* fixed add to cart bar */
  fixedAddBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "#fff0", // transparent; inner button has color
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderTopWidth: 0,
  },
  addToCartBtnFull: {
    backgroundColor: "#2bb673",
    paddingVertical: 14,
    borderRadius: 6,
    alignItems: "center",
  },



  detailContainer: { flex: 1, backgroundColor: "#fff", overflow: "hidden" },
  detailImage: { width: "100%", height: 400, backgroundColor: "#eee" },
  detailContent: { padding: 20 },
  detailTitle: { fontSize: 22, fontWeight: "700" },

  priceRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  price: { fontSize: 24, fontWeight: "700" },
  oldPrice: { marginLeft: 10, textDecorationLine: "line-through", color: "#B71C1C" },
  discount: { marginLeft: 10, color: "#D84315" },

  sectionLabel: { marginTop: 20, fontSize: 16, fontWeight: "600" },

  /* Sizes (pills) */
  sizeRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 10 },
  sizeCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  sizeSelected: {
    backgroundColor: "#0A4DA3",
    borderColor: "#0A4DA3",
  },
  sizeText: { color: "#000" },

  /* Colors */
  colorRow: { flexDirection: "row", marginTop: 10 },
  colorCircle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 10,
  },
  colorSelected: {
    borderWidth: 3,
    borderColor: "#444",
  },

  /* Quantity */
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  qtyBtn: {
    fontSize: 25,
    paddingHorizontal: 20,
  },
  qtyValue: {
    fontSize: 20,
    marginHorizontal: 15,
  },

  /* Add to cart */
  addToCartBtn: {
    backgroundColor: "#00C853",
    padding: 18,
    borderRadius: 6,
    marginTop: 30,
    alignItems: "center",
  },
  addToCartText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  /* =========================
     AUTH / INPUTS / BUTTONS / HELPERS
     - login & signup use these shared styles
     ========================= */
  // Logo image at top
  logo: {
    width: 440,
    height: 240,
    alignSelf: "center",
    marginBottom: 20,
    tintColor: "#fff",
  },
  // Underline text inputs (thin)
  input: {
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.15)",
    marginVertical: 14,
    paddingVertical: 8,
    color: "#fff",
    fontSize: 16,
  },
  // Primary white button (used for Sign In/Sign Up)
  primaryBtn: {
    backgroundColor: "#fff",
    padding: 14,
    alignItems: "center",
    marginVertical: 12,
  },
  primaryBtnText: {
    fontWeight: "700",
    color: "#075BB5",
    fontSize: 16,
  },
  // Secondary link text
  link: {
    color: "#fff",
    textAlign: "center",
    marginTop: 8,
    textDecorationLine: "underline",
  },
  // Small helper text (ex: Forgot Password)
  helperTextRight: {
    color: "#ffffffd2",
    textAlign: "right",
    marginBottom: 10,
  },
  // "OR" separator
  orText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 8,
  },

  /* =========================
     GOOGLE BUTTON (small logo + label)
     ========================= */
 googleBtn: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#fff",
  padding: 14,
  marginVertical: 8,
},

// Red G without circle
googlePlainG: {
  color: "#d23b3b",
  fontWeight: "800",
  fontSize: 20,
  marginRight: 12, // increased gap for label
  marginLeft: -4,  // pulls G more to the left
},


  /* =========================
     DATE PICKER / MODAL (if used)
     - kept small in case you want to revert to custom modal
     ========================= */
  dateModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  dateModalCard: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateColumn: {
    alignItems: "center",
    width: "30%",
  },
  dateValue: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 8,
  },
  dateStepper: {
    flexDirection: "row",
    alignItems: "center",
  },
  stepBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 4,
    marginHorizontal: 8,
  },
  stepBtnText: {
    fontSize: 18,
    fontWeight: "700",
  },

  /* =========================
     MISC / UTILITIES
     ========================= */
  // small spacer utilities you can reuse
  centerRow: { flexDirection: "row", alignItems: "center", justifyContent: "center" },
  hidden: { display: "none" },
});

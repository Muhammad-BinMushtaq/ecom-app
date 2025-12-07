// app/product/[id].tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import styles from "../../styles/commonStyles";

const { width } = Dimensions.get("window");
const sizes = ["S", "M", "L", "XL", "XXL", "3XL"];
const colors = ["#8A0F0F", "#17C964", "#0F3D87"];

const ProductDetailScreen = () => {
  const product: any = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [selectedSize, setSelectedSize] = useState("L");
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);

  // image source fallback when param is not a require-able image
  const imageSource =
    product.image && typeof product.image === "object"
      ? product.image
      : require("../../assets/images/Tshirt.png");

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView
        style={styles.detailContainer}
        contentContainerStyle={{ paddingBottom: 100 }} // leave space for fixed bar
      >
        {/* IMAGE WRAPPER (so top bar can be absolute inside) */}
        <View style={{ width: "100%", height: 380, backgroundColor: "#fff" }}>
          <Image source={imageSource} style={[styles.detailImage, { height: 380 }]} />

          {/* Top bar over image: back + icons */}
          <View
            style={[
              styles.prodTopBar,
              { paddingTop: insets.top > 0 ? insets.top : 12 },
            ]}
          >
            <View style={styles.prodTopLeft}>
              <TouchableOpacity
                style={styles.topIconBtn}
                onPress={() => router.back()}
              >
                <Text style={styles.topIconText}>‹</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.prodTopRight}>
              <TouchableOpacity style={styles.topIconBtn}>
                <Text style={styles.topIconText}>🔍</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.topIconBtn}>
                <Text style={styles.topIconText}>🛒</Text>
                <View style={styles.notifBadge}>
                  <Text style={styles.notifBadgeText}>2</Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* pagination dots (center bottom of image) */}
          <View style={styles.imageDotsContainer}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.dotInactive]} />
            <View style={[styles.dot, styles.dotInactive]} />
          </View>
        </View>

        {/* Product Info */}
        <View style={styles.detailContent}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={styles.detailTitle}>{product.title ?? "Product Title"}</Text>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity onPress={() => setLiked((l) => !l)} style={{ marginRight: 12 }}>
                <Text style={[styles.heartIcon, liked && styles.heartIconActive]}>
                  ♥
                </Text>

              </TouchableOpacity>

              <TouchableOpacity>
                <Text style={styles.bookmarkIcon}>🔖</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.priceRow, { marginTop: 12 }]}>
            <Text style={styles.price}>$50</Text>
            <Text style={styles.oldPrice}>$70</Text>
            <Text style={styles.discount}>(33% off)</Text>


          </View>

          <View style={{ height: 1, backgroundColor: "#eee", marginTop: 16 }} />

          {/* Sizes */}
          <Text style={styles.sectionLabel}>Size</Text>
          <View style={styles.sizeRow}>
            {sizes.map((s) => (
              <TouchableOpacity
                key={s}
                style={[
                  styles.sizeCircle,
                  selectedSize === s ? styles.sizeSelected : null,
                ]}
                onPress={() => setSelectedSize(s)}
              >
                <Text style={[styles.sizeText, selectedSize === s && { color: "#fff" }]}>
                  {s}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ height: 1, backgroundColor: "#eee", marginTop: 16 }} />

          {/* Colors */}
          <Text style={styles.sectionLabel}>Color</Text>
          <View style={styles.colorRow}>
            {colors.map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.colorCircle,
                  { backgroundColor: c },
                  selectedColor === c && styles.colorSelected,
                ]}
                onPress={() => setSelectedColor(c)}
              />
            ))}
          </View>

          <View style={{ height: 1, backgroundColor: "#eee", marginTop: 16 }} />

          {/* Quantity */}
          <Text style={styles.sectionLabel}>Quantity</Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity onPress={() => setQuantity(Math.max(1, quantity - 1))}>
              <Text style={styles.qtyBtn}>−</Text>
            </TouchableOpacity>

            <Text style={styles.qtyValue}>{quantity}</Text>

            <TouchableOpacity onPress={() => setQuantity(quantity + 1)}>
              <Text style={styles.qtyBtn}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Fixed ADD TO CART bar */}
      <View style={[styles.fixedAddBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
        <TouchableOpacity style={styles.addToCartBtnFull}>
          <Text style={styles.addToCartText}>ADD TO CART</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetailScreen;

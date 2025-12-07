// app/index.tsx
import { Link } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Swiper from "react-native-swiper";
import styles from "../styles/commonStyles";

const { width } = Dimensions.get("window");

// Categories
const categories = [
  { id: "1", title: "MEN", image: require("../assets/images/men_avatar.png") },
  { id: "2", title: "WOMEN", image: require("../assets/images/women_avatar.png") },
  { id: "3", title: "KIDS", image: require("../assets/images/kid_avatar.png") },
  { id: "4", title: "OFFER ZONE", image: require("../assets/images/offerzone_avatar.png") },
];

// Top Selling (now includes a `category` field to allow filtering)
const topSelling = [
  { id: "1", title: "Women Jeans", items: 123, category: "Women", image: require("../assets/images/jeans.png") },
  { id: "2", title: "Men's T Shirts", items: 420, category: "Men", image: require("../assets/images/Tshirt.png") },
  { id: "3", title: "Running Shoes", items: 85, category: "Men", image: require("../assets/images/shoes.png") },
  { id: "4", title: "Nike Tracksuits", items: 45, category: "Men", image: require("../assets/images/track.jpg") },
];

const HomeScreen = () => {
  const insets = useSafeAreaInsets();

  // Selected filter: null means show all. Only 'Men' and 'Women' are supported per your request.
  const [selectedCategory, setSelectedCategory] = useState<null | 'Men' | 'Women'>(null);

  // Determine which items to render
  const itemsToShow = selectedCategory ? topSelling.filter(p => p.category === selectedCategory) : topSelling;

  // When a category item is pressed:
  // - If it's MEN or WOMEN, set selectedCategory
  // - If it's KIDS or OFFER ZONE, do nothing (per your requirement)
  function onPressCategory(title: string) {
    if (title === 'MEN') {
      setSelectedCategory(prev => (prev === 'Men' ? null : 'Men')); // toggle on repeated tap
    } else if (title === 'WOMEN') {
      setSelectedCategory(prev => (prev === 'Women' ? null : 'Women'));
    } else {
   
    }
  }

  return (
    <ScrollView style={[styles.container, { paddingTop: 0 }]}>

      {/* CAROUSEL WRAPPER */}
      <View style={[styles.carouselContainer, { height: 300 }]}>
        <Swiper
          autoplay
          autoplayTimeout={3}
          showsPagination
          activeDotColor="#fff"
          dotColor="rgba(255,255,255,0.5)"
          // move pagination dots to left
          paginationStyle={{ bottom: 12, right: 16, left: 0 }}
          containerStyle={{ height: "100%" }}
        >
          <View style={{ width, height: "100%" }}>
            <Image source={require("../assets/images/Tshirt.png")} style={styles.carouselImage} />
          </View>

          <View style={{ width, height: "100%" }}>
            <Image source={require("../assets/images/shoes.png")} style={styles.carouselImage} />
          </View>

          <View style={{ width, height: "100%" }}>
            <Image source={require("../assets/images/track.jpg")} style={styles.carouselImage} />
          </View>
        </Swiper>

        {/* OVERLAY: covers full carousel (uses safe-area insets) */}
        <View style={[styles.carouselOverlay, { paddingTop: insets.top + 12 }]}>
          {/* Top bar: hamburger + HOME on left, icons on right */}
          <View style={[styles.topBarRow, { paddingHorizontal: 12 }]}>
            <View style={styles.topBarLeft}>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>☰</Text>
              </TouchableOpacity>
              <Text style={styles.topBarTitle}>HOME</Text>
            </View>

            <View style={styles.topBarRight}>
              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>🔔</Text>
                {/* notification badge */}
                <View style={styles.notifBadge}>
                  <Text style={styles.notifBadgeText}>2</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>🛒</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconButton}>
                <Text style={styles.iconText}>⋮</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Left-aligned hero text */}
          <View style={styles.bannerTextBlock}>
            <Text style={styles.bannerTitle}>NEW{'\n'}ARRIVALS</Text>
            <Text style={styles.bannerSubtitle}>200+ New Items</Text>
            <TouchableOpacity style={{ marginTop: 12 }}>
              <Text style={styles.shopNow}>Shop it →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Categories */}
      <View style={styles.categoryContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.categoryItem}
            onPress={() => onPressCategory(cat.title)}
          >
            <Image source={cat.image} style={styles.categoryImage} />
            <Text style={styles.categoryLabel}>{cat.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Offer */}
      <View style={styles.offerWrapper}>
        <View style={styles.offerOutline}>
          <View style={styles.offerCardRow}>
            <Image
              source={require("../assets/images/summer_offer.png")}
              style={styles.offerImage}
            />

            <View style={styles.offerTextArea}>
              <Text style={styles.offerSmallLabel}>SUMMER OFFER</Text>
              <Text style={styles.offerPercentBig}>50-70%</Text>
              <Text style={styles.offerOffText}>OFF</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Top Selling */}
      <Text style={styles.topSellingTitle}>TOP SELLINGS</Text>

      <View style={styles.productGrid}>
        {itemsToShow.map((item) => (
          <Link
            key={item.id}
            href={{
              pathname: "/product/[id]",
              params: { ...item }
            }}
            asChild
          >
            <TouchableOpacity style={styles.productCard}>
              <Image source={item.image} style={styles.productImage} />
              <Text style={styles.productTitle}>{item.title}</Text>
              <Text style={styles.productCount}>{item.items} Items</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
};

export default HomeScreen;

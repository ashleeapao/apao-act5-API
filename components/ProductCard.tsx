import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
};

type ProductCardProps = {
  product: Product;
  onPress: () => void;
};

export default function ProductCard({
  product,
  onPress,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      {/* Product Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Product Information */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>

        <Text style={styles.category}>
          {product.category}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        {/* Price and Rating */}
        <View style={styles.infoRow}>
          <Text style={styles.price}>
            ${product.price.toFixed(2)}
          </Text>

          <View style={styles.ratingContainer}>
            <Text style={styles.star}>★</Text>

            <Text style={styles.rating}>
              {product.rating}
            </Text>
          </View>
        </View>

        {/* View Details Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            View Details
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 18,
    overflow: "hidden",

    elevation: 3,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },

  imageContainer: {
    width: "100%",
    height: 190,
    backgroundColor: "#f8fafc",
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 19,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 5,
  },

  category: {
    fontSize: 13,
    color: "#2563eb",
    textTransform: "capitalize",
    fontWeight: "600",
    marginBottom: 9,
  },

  description: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  price: {
    fontSize: 21,
    fontWeight: "700",
    color: "#2563eb",
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  star: {
    fontSize: 18,
    color: "#f59e0b",
    marginRight: 5,
  },

  rating: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },

  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
});
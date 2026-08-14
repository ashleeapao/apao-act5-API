import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
};

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();

  const [product, setProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const getProduct = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://dummyjson.com/products/${id}`
      );

      if (!response.ok) {
        throw new Error(
          "Product not found."
        );
      }

      const data: Product =
        await response.json();

      setProduct(data);
    } catch (error) {
      console.log(error);

      setError(
        "Unable to load product details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator
          size="large"
          color="#2563eb"
        />

        <Text style={styles.loadingText}>
          Loading product details...
        </Text>
      </SafeAreaView>
    );
  }

  if (error || !product) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.errorIcon}>
          !
        </Text>

        <Text style={styles.errorTitle}>
          Unable to load product
        </Text>

        <Text style={styles.errorText}>
          {error || "Product not found."}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: product.thumbnail,
            }}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          {/* Title */}
          <Text style={styles.title}>
            {product.title}
          </Text>

          {/* Category */}
          <Text style={styles.category}>
            {product.category}
          </Text>

          {/* Price */}
          <Text style={styles.price}>
            ${product.price.toFixed(2)}
          </Text>

          {/* Rating and Stock */}
          <View style={styles.infoContainer}>
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>
                Rating
              </Text>

              <View style={styles.ratingRow}>
                <Text style={styles.star}>
                  ★
                </Text>

                <Text style={styles.infoValue}>
                  {product.rating}
                </Text>
              </View>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>
                Stock
              </Text>

              <Text style={styles.infoValue}>
                {product.stock}
              </Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Description
            </Text>

            <Text style={styles.description}>
              {product.description}
            </Text>
          </View>

          {/* Product Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Product Information
            </Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>
                Brand
              </Text>

              <Text style={styles.detailValue}>
                {product.brand || "N/A"}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>
                Category
              </Text>

              <Text style={styles.detailValue}>
                {product.category}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>
                Discount
              </Text>

              <Text style={styles.detailValue}>
                {product.discountPercentage}%
              </Text>
            </View>

            <View
              style={[
                styles.detailRow,
                styles.lastRow,
              ]}
            >
              <Text style={styles.detailLabel}>
                Product ID
              </Text>

              <Text style={styles.detailValue}>
                #{product.id}
              </Text>
            </View>
          </View>

          {/* Bottom spacing */}
          <View style={styles.bottomSpace} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },

  imageContainer: {
    width: "100%",
    height: 280,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },

  mainImage: {
    width: "100%",
    height: "100%",
  },

  content: {
    padding: 18,
  },

  title: {
    fontSize: 27,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 6,
  },

  category: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2563eb",
    textTransform: "capitalize",
    marginBottom: 10,
  },

  price: {
    fontSize: 29,
    fontWeight: "800",
    color: "#2563eb",
    marginBottom: 18,
  },

  infoContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },

  infoBox: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },

  infoLabel: {
    fontSize: 13,
    color: "#6b7280",
    marginBottom: 5,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  star: {
    color: "#f59e0b",
    fontSize: 18,
    marginRight: 5,
  },

  infoValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  section: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 17,
    marginBottom: 14,

    elevation: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.06,
    shadowRadius: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    lineHeight: 22,
    color: "#6b7280",
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },

  lastRow: {
    borderBottomWidth: 0,
  },

  detailLabel: {
    fontSize: 14,
    color: "#6b7280",
  },

  detailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
    maxWidth: "55%",
    textAlign: "right",
  },

  bottomSpace: {
    height: 20,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    padding: 25,
  },

  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: "#6b7280",
  },

  errorIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#fee2e2",
    color: "#dc2626",
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 12,
  },

  errorTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 7,
  },

  errorText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 20,
  },
});
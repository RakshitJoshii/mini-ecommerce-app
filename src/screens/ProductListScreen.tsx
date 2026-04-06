import React, { useEffect, useState } from "react";
import { View, FlatList, StyleSheet, TextInput, Text, TouchableOpacity } from "react-native";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { addToCart } from "../redux/slices/cartSlice";
import { Product } from "../types";

const ProductListScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const { products, loading, error } = useAppSelector(state => state.products);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const getProductType = (product: Product) => {
    const title = product.title.toLowerCase();
    if (title.includes("t-shirt") || title.includes("shirt")) return "Shirts";
    if (title.includes("jacket")) return "Jackets";
    if (title.includes("backpack")) return "Backpacks";
    if (product.category.includes("electronics")) return "Electronics";
    if (product.category.includes("jewelery")) return "Jewelry";
    return "Others";
  };

  const categories = ["All", "Shirts", "Jackets", "Backpacks", "Electronics", "Jewelry"];

  const filteredProducts = products.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const productType = getProductType(item);
    const matchesCategory = selectedCategory === "All" || productType === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <Loader />;
  if (error) return <Text>Error loading products</Text>;

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search products..."
        placeholderTextColor="#999"
        style={styles.search}
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.filterContainer}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={{ alignItems: "center" }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, selectedCategory === item && styles.activeChip]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[styles.chipText, selectedCategory === item && styles.activeChipText]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
            onAddToCart={() => dispatch(addToCart(item))}
          />
        )}
      />
    </View>
  );
};

export default ProductListScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#F5F7FA" },
  search: { backgroundColor: "#fff", padding: 12, borderRadius: 10, marginBottom: 10, elevation: 2 },
  filterContainer: { height: 50, marginBottom: 10, justifyContent: "center" },
  chip: { height: 32, justifyContent: "center", paddingHorizontal: 12, backgroundColor: "#eee", borderRadius: 20, marginRight: 8 },
  activeChip: { backgroundColor: "#0A84FF" },
  chipText: { color: "#000" },
  activeChipText: { color: "#fff", fontWeight: "bold" },
});
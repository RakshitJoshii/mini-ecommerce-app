import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";
import { useAppDispatch } from "../redux/hooks";
import { addToCart } from "../redux/slices/cartSlice";

const ProductDetailScreen = ({ route }: any) => {
  const { product } = route.params;
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <Text style={styles.title}>{product.title}</Text>

      <Text style={styles.price}>₹ {product.price}</Text>

      <Text style={styles.desc}>{product.description}</Text>

      <Button
        title="Add to Cart"
        onPress={() => dispatch(addToCart(product))}
      />
    </View>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
container: {
  flex: 1,
  padding: 15,
  backgroundColor: "#fff",
},
image: {
  height: 250,
  resizeMode: "contain",
  marginBottom: 10,
},
title: {
  fontSize: 20,
  fontWeight: "bold",
},
price: {
  fontSize: 18,
  color: "#0A84FF",
  marginVertical: 10,
},
desc: {
  color: "#6E6E73",
  marginBottom: 20,
},
});
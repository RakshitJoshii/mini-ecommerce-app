import React from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { removeFromCart, updateQuantity } from "../redux/slices/cartSlice";

const CartScreen = () => {
  const items = useAppSelector(state => state.cart.items || []);
  const dispatch = useAppDispatch();

  const total = (items || []).reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (items.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>Your cart is empty 🛒</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>
              <Text style={styles.qty}>Qty: {item.quantity}</Text>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.btn} onPress={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>
                  <Text style={styles.btnText}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btn} onPress={() => item.quantity > 1 && dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>
                  <Text style={styles.btnText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.btn, styles.removeBtn]} onPress={() => dispatch(removeFromCart(item.id))}>
                  <Text style={styles.btnText}>Remove</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <View style={styles.totalContainer}>
        <Text style={styles.total}>Total: ₹ {total.toFixed(2)}</Text>
      </View>
    </View>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#F5F7FA" },
  emptyText: { textAlign: "center", fontSize: 18, marginTop: 50 },
  item: { flexDirection: "row", alignItems: "center", marginBottom: 12, padding: 12, backgroundColor: "#fff", borderRadius: 10, elevation: 3 },
  image: { width: 90, height: 90, resizeMode: "contain", marginRight: 12 },
  info: { flex: 1, justifyContent: "space-between" },
  title: { fontSize: 14, fontWeight: "600" },
  price: { color: "#0A84FF", marginVertical: 4, fontWeight: "bold" },
  qty: { color: "#555" },
  actions: { flexDirection: "row", marginTop: 8, alignItems: "center" },
  btn: { backgroundColor: "#0A84FF", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, marginRight: 8 },
  removeBtn: { backgroundColor: "#FF3B30" },
  btnText: { color: "#fff", fontWeight: "bold" },
  totalContainer: { padding: 12, backgroundColor: "#fff", borderRadius: 10, elevation: 3 },
  total: { fontSize: 20, fontWeight: "bold", textAlign: "center", color: "#0A84FF" },
});
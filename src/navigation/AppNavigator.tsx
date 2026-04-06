import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import { TouchableOpacity, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Stack = createNativeStackNavigator();

const CartButton = () => {
  const navigation: any = useNavigation();
  return (
    <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
      <Text style={{ marginRight: 15, fontSize: 16 }}>🛒</Text>
    </TouchableOpacity>
  );
};

const AppNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Products"
      component={ProductListScreen}
      options={{ title: "Products", headerRight: () => <CartButton /> }}
    />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: "Product Details" }} />
    <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Your Cart" }} />
  </Stack.Navigator>
);

export default AppNavigator;
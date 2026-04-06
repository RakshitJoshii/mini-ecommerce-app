import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./src/navigation/AppNavigator";
import { Provider } from "react-redux";
import { store } from "./src/redux/store";
import { loadCart } from "./src/utils/storage";
import { setCart } from "./src/redux/slices/cartSlice";

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const initApp = async () => {
      try {
        const savedCart = await loadCart();
        if (savedCart && savedCart.length > 0) {
          store.dispatch(setCart(savedCart));
        }
      } catch (error) {
        console.log("Error loading cart:", error);
      } finally {
        setIsReady(true);
      }
    };
    initApp();
  }, []);

  if (!isReady) return null;

  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </Provider>
  );
}
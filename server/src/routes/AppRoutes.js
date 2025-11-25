// src/routes/AppRoutes.js
import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AuthContext } from "../context/AuthContext";

import LoginScreen from "../telas/Login";
import RegisterScreen from "../telas/Register";
import WeekScreen from "../telas/Week";
import MateriaDetalhesScreen from "../telas/MateriaDetalhes";

const Stack = createNativeStackNavigator();

export default function AppRoutes() {
  const { userToken, loading } = useContext(AuthContext);

  if (loading) return null; // ou splash screen

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {userToken ? (
          <>
            <Stack.Screen name="WeekScreen" component={WeekScreen} />
            <Stack.Screen
              name="MateriaDetalhesScreen"
              component={MateriaDetalhesScreen}
            />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import "react-native-gesture-handler";
import { StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./src/telas/HomeScreen";
import Login from "./src/telas/Login";
import Register from "./src/telas/Register";
import MateriaListScreen from "./src/telas/MateriaListScreen";
import NovaMateriaScreen from "./src/telas/NovaMateriaScreen/index.js";
import WeekScreen from "./src/telas/WeekScreen";
import MateriaDetalhesScreen from "./src/telas/MateriaDetalhesScreen";
import AddProvaScreen from "./src/telas/AddProvaScreen";
import EditProvaScreen from "./src/telas/EditProvaScreen";
import AddEditConteudoScreen from "./src/telas/AddEditConteudoScreen/index.js";
import AuthProvider from "./src/Context/AuthContext";


const telas = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <telas.Navigator initialRouteName="HomeScreen">
          <telas.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />
          <telas.Screen name="Login" component={Login} />
          <telas.Screen name="Register" component={Register} />
          <telas.Screen name="WeekScreen" component={WeekScreen} />
          <telas.Screen name="MateriaListScreen" component={MateriaListScreen} />
          <telas.Screen name="NovaMateriaScreen" component={NovaMateriaScreen} />
          <telas.Screen
            name="MateriaDetalhesScreen"
            component={MateriaDetalhesScreen}
          />
          <telas.Screen name="AddProvaScreen" component={AddProvaScreen} />
          <telas.Screen name="EditProvaScreen" component={EditProvaScreen} />
          <telas.Screen
            name="AddEditConteudoScreen"
            component={AddEditConteudoScreen}
          />
        </telas.Navigator>
      </NavigationContainer>
    </AuthProvider>
  );
}
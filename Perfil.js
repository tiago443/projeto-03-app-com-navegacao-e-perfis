import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "../screens/Home";
import Perfil from "../screens/Perfil";
import Configuracoes from "../screens/Configuracoes";
import Musicas from "../screens/Musicas";

const Tab = createBottomTabNavigator();

export default function Tabs({ route }) {
  const nome = route.params?.nome;

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#121212" },
        headerTintColor: "#fff",
        tabBarStyle: { backgroundColor: "#121212" },
        tabBarActiveTintColor: "#E50914"
      }}
    >
      <Tab.Screen name="Home">
        {(props) => <Home {...props} nome={nome} />}
      </Tab.Screen>

      <Tab.Screen name="Músicas" component={Musicas} />

      <Tab.Screen name="Perfil">
        {(props) => <Perfil {...props} nome={nome} />}
      </Tab.Screen>

      <Tab.Screen name="Config">
        {(props) => <Configuracoes {...props} nome={nome} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}
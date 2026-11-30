import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { ROUTES } from './routes';
import { colors } from '../utils/theme';
import HomeScreen from '../screens/HomeScreen';
import SellScreen from '../screens/SellScreen';
import SalesScreen from '../screens/SalesScreen';
import InventoryScreen from '../screens/InventoryScreen';
import MenuScreen from '../screens/MenuScreen';

const Tab = createBottomTabNavigator();

const ICONS = {
  [ROUTES.HOME]: ['home', 'home-outline'],
  [ROUTES.SELL]: ['cart', 'cart-outline'],
  [ROUTES.SALES]: ['receipt', 'receipt-outline'],
  [ROUTES.INVENTORY]: ['cube', 'cube-outline'],
  [ROUTES.MENU]: ['restaurant', 'restaurant-outline'],
};

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textDim,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarIcon: ({ focused, color, size }) => {
          const [active, inactive] = ICONS[route.name];
          return <Ionicons name={focused ? active : inactive} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name={ROUTES.HOME} component={HomeScreen} />
      <Tab.Screen name={ROUTES.SELL} component={SellScreen} />
      <Tab.Screen name={ROUTES.SALES} component={SalesScreen} />
      <Tab.Screen name={ROUTES.INVENTORY} component={InventoryScreen} />
      <Tab.Screen name={ROUTES.MENU} component={MenuScreen} options={{ title: 'Menú' }} />
    </Tab.Navigator>
  );
}

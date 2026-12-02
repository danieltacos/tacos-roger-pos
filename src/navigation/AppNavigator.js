import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from './routes';
import { navigationTheme, colors } from '../utils/theme';
import TabNavigator from './TabNavigator';
import SaleDetailScreen from '../screens/SaleDetailScreen';
import ProductFormScreen from '../screens/ProductFormScreen';
import SupplyFormScreen from '../screens/SupplyFormScreen';
import SupplyEntryScreen from '../screens/SupplyEntryScreen';
import ReportsScreen from '../screens/ReportsScreen';
import AboutScreen from '../screens/AboutScreen';

const Stack = createNativeStackNavigator();

// Stack raíz: las pestañas y, encima, las pantallas secundarias.
export default function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name={ROUTES.TABS} component={TabNavigator} />
        <Stack.Screen name={ROUTES.SALE_DETAIL} component={SaleDetailScreen} />
        <Stack.Screen name={ROUTES.PRODUCT_FORM} component={ProductFormScreen} />
        <Stack.Screen name={ROUTES.SUPPLY_FORM} component={SupplyFormScreen} />
        <Stack.Screen name={ROUTES.SUPPLY_ENTRY} component={SupplyEntryScreen} />
        <Stack.Screen name={ROUTES.REPORTS} component={ReportsScreen} />
        <Stack.Screen name={ROUTES.ABOUT} component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

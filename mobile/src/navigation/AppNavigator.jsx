import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';

// Auth Screens
import SplashScreen from '../screens/Auth/SplashScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';

// Main Screens
import HomeScreen from '../screens/Home/HomeScreen';
import SearchScreen from '../screens/Search/SearchScreen';
import PlaceDetailScreen from '../screens/Place/PlaceDetailScreen';
import HotelListScreen from '../screens/Hotel/HotelListScreen';
import HotelDetailScreen from '../screens/Hotel/HotelDetailScreen';
import BookingScreen from '../screens/Hotel/BookingScreen';
import RestaurantListScreen from '../screens/Restaurant/RestaurantListScreen';
import TransportScreen from '../screens/Transport/TransportScreen';
import TripPlannerScreen from '../screens/TripPlanner/TripPlannerScreen';
import TripDetailScreen from '../screens/TripPlanner/TripDetailScreen';
import ChatbotScreen from '../screens/Chatbot/ChatbotScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import { FavouritesScreen, MyBookingsScreen, MyTripsScreen, EmergencyScreen, SettingsScreen } from '../screens/Profile/FavouritesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="PlaceDetail" component={PlaceDetailScreen} />
        <Stack.Screen name="HotelList" component={HotelListScreen} />
        <Stack.Screen name="HotelDetail" component={HotelDetailScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="RestaurantList" component={RestaurantListScreen} />
        <Stack.Screen name="Transport" component={TransportScreen} />
    </Stack.Navigator>
);

const ProfileStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Favourites" component={FavouritesScreen} />
        <Stack.Screen name="MyBookings" component={MyBookingsScreen} />
        <Stack.Screen name="MyTrips" component={MyTripsScreen} />
        <Stack.Screen name="TripDetail" component={TripDetailScreen} />
        <Stack.Screen name="Emergency" component={EmergencyScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
);

const TripStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="TripPlanner" component={TripPlannerScreen} />
        <Stack.Screen name="TripDetail" component={TripDetailScreen} />
    </Stack.Navigator>
);

const MainTabs = () => {
    const { colors } = useThemeStore();
    const insets = useSafeAreaInsets();
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.tabBar,
                    borderTopColor: colors.border,
                    height: 60 + insets.bottom,
                    paddingBottom: insets.bottom + 4,
                    paddingTop: 6,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.tabBarInactive,
                tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
                tabBarIcon: ({ focused, color }) => {
                    const icons = {
                        HomeTab: focused ? 'home' : 'home-outline',
                        SearchTab: focused ? 'search' : 'search-outline',
                        TripTab: focused ? 'map' : 'map-outline',
                        ChatTab: focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline',
                        ProfileTab: focused ? 'person' : 'person-outline',
                    };
                    return <Ionicons name={icons[route.name] || 'home-outline'} size={22} color={color} />;
                },
            })}
        >
            <Tab.Screen name="HomeTab" component={HomeStack} options={{ tabBarLabel: 'Explore' }} />
            <Tab.Screen name="SearchTab" component={SearchScreen} options={{ tabBarLabel: 'Search' }} />
            <Tab.Screen name="TripTab" component={TripStack} options={{ tabBarLabel: 'Trips' }} />
            <Tab.Screen name="ChatTab" component={ChatbotScreen} options={{ tabBarLabel: 'AI Chat' }} />
            <Tab.Screen name="ProfileTab" component={ProfileStack} options={{ tabBarLabel: 'Profile' }} />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const { isAuthenticated, loadUser } = useAuthStore();
    const { colors } = useThemeStore();

    useEffect(() => { loadUser(); }, []);

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!isAuthenticated ? (
                    <>
                        <Stack.Screen name="Splash" component={SplashScreen} />
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                ) : (
                    <Stack.Screen name="Main" component={MainTabs} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;

import React from 'react';
import { Icon, Touchable, useTheme } from '@draftbit/ui';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { I18nManager, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { systemWeights } from 'react-native-typography';
import LinkingConfiguration from './LinkingConfiguration';
import CheckEstimationsScreen from './screens/CheckEstimationsScreen';
import FinishScreen from './screens/FinishScreen';
import PackageScreen from './screens/PackageScreen';
import PersonalScreen from './screens/PersonalScreen';
import RecipientAddressScreen from './screens/RecipientAddressScreen';
import TopUpScreen from './screens/TopUpScreen';
import TrackOrderScreen from './screens/TrackOrderScreen';
import TrackingDetailsScreen from './screens/TrackingDetailsScreen';
import palettes from './themes/palettes';
import Breakpoints from './utils/Breakpoints';
import useNavigation from './utils/useNavigation';
import useWindowDimensions from './utils/useWindowDimensions';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function DefaultAndroidBackIcon({ tintColor }) {
  return (
    <View style={[styles.headerContainer, styles.headerContainerLeft]}>
      <Icon
        name="AntDesign/arrowleft"
        size={24}
        color={tintColor}
        style={[styles.headerIcon, styles.headerIconLeft]}
      />
    </View>
  );
}

function DefaultDrawerIcon({ tintColor }) {
  const navigation = useNavigation();
  return (
    <Touchable
      onPress={() => navigation.toggleDrawer()}
      style={[styles.headerContainer, styles.headerContainerLeft]}
    >
      <Icon
        name="EvilIcons/navicon"
        size={27}
        color={tintColor}
        style={[styles.headerIcon, styles.headerIconLeft]}
      />
    </Touchable>
  );
}

function BottomTabNavigator() {
  const theme = useTheme();

  const tabBarOrDrawerIcons = {
    PersonalScreen: 'MaterialCommunityIcons/package-variant',
    TrackOrderScreen: 'MaterialCommunityIcons/map-search-outline',
    TopUpScreen: 'MaterialIcons/attach-money',
  };

  return (
    <Tab.Navigator
      initialRouteName="SendPackageScreen"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: palettes.ShipIt['App Green'],
        tabBarInactiveTintColor: palettes.ShipIt['text placeholder'],
        tabBarStyle: {
          backgroundColor: theme.colors.background.brand,
          borderTopColor: 'transparent',
        },
      }}
    >
      <Tab.Screen
        name="PersonalScreen"
        component={PersonalScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Icon
              name="MaterialCommunityIcons/package-variant"
              size={25}
              color={
                focused
                  ? palettes.ShipIt['App Green']
                  : palettes.ShipIt['text placeholder']
              }
            />
          ),
          title: 'Personal',
        }}
      />
      <Tab.Screen
        name="TrackOrderScreen"
        component={TrackOrderScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Icon
              name="MaterialCommunityIcons/map-search-outline"
              size={25}
              color={
                focused
                  ? palettes.ShipIt['App Green']
                  : palettes.ShipIt['text placeholder']
              }
            />
          ),
          title: 'Track Order',
        }}
      />
      <Tab.Screen
        name="TopUpScreen"
        component={TopUpScreen}
        options={{
          tabBarIcon: ({ focused, color }) => (
            <Icon
              name="MaterialIcons/attach-money"
              size={25}
              color={
                focused
                  ? palettes.ShipIt['App Green']
                  : palettes.ShipIt['text placeholder']
              }
            />
          ),
          title: 'Top Up',
        }}
      />
    </Tab.Navigator>
  );
}

export default function RootAppNavigator() {
  const theme = useTheme();

  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        colors: {
          ...DefaultTheme.colors,
          background: theme.colors.background.base,
        },
      }}
      linking={LinkingConfiguration}
    >
      <Stack.Navigator
        initialRouteName="BottomTabNavigator"
        screenOptions={{
          cardStyle: { flex: 1 },
          headerLeft: ({ tintColor, canGoBack }) =>
            canGoBack ? (
              <View
                style={[styles.headerContainer, styles.headerContainerLeft]}
              >
                <Icon
                  name="AntDesign/arrowleft"
                  size={Platform.OS === 'ios' ? 21 : 24}
                  color={tintColor}
                  style={[styles.headerIcon, styles.headerIconLeft]}
                />
              </View>
            ) : null,
          headerMode: 'screen',
          headerShown: false,
          headerTitle: 'Ship It',
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen
          name="CheckEstimationsScreen"
          component={CheckEstimationsScreen}
          options={{
            title: 'Check Estimations',
          }}
        />
        <Stack.Screen
          name="FinishScreen"
          component={FinishScreen}
          options={{
            title: 'Finish',
          }}
        />
        <Stack.Screen
          name="PackageScreen"
          component={PackageScreen}
          options={{
            title: 'Package',
          }}
        />
        <Stack.Screen
          name="RecipientAddressScreen"
          component={RecipientAddressScreen}
          options={{
            title: 'Recipient Address',
          }}
        />
        <Stack.Screen
          name="TrackingDetailsScreen"
          component={TrackingDetailsScreen}
          options={{
            title: 'Tracking Details',
          }}
        />
        <Stack.Screen
          name="BottomTabNavigator"
          component={BottomTabNavigator}
          options={{
            title: 'Bottom Tab Navigator',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    ...Platform.select({
      ios: null,
      default: {
        marginVertical: 3,
        marginHorizontal: 11,
      },
    }),
  },
  headerContainerLeft: Platform.select({ ios: { marginLeft: 8 } }),
  headerIcon: Platform.select({
    ios: {
      marginVertical: 12,
      resizeMode: 'contain',
      transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }],
    },
    default: {
      margin: 3,
      resizeMode: 'contain',
      transform: [{ scaleX: I18nManager.isRTL ? -1 : 1 }],
    },
  }),
  headerIconLeft: Platform.select({ ios: { marginRight: 6 } }),
});

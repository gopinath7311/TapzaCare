import React, {useMemo} from 'react';
import {StatusBar, StyleSheet, View} from 'react-native';
import {
  createNavigationContainerRef,
  NavigationContainer,
  useNavigation,
} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {useAppState} from '../state/AppStateContext';
import {AppIcon} from '../components/icons/AppIcon';
import {HomeScreen} from '../screens/HomeScreen';
import {BookingsScreen} from '../screens/BookingsScreen';
import {PrescriptionsScreen} from '../screens/PrescriptionsScreen';
import {ProfileScreen} from '../screens/ProfileScreen';
import {DoctorDetailScreen} from '../screens/DoctorDetailScreen';
import {PrescriptionDetailScreen} from '../screens/PrescriptionDetailScreen';
import {AdminConfigScreen} from '../screens/AdminConfigScreen';
import {BookingBottomSheet} from '../components/booking/BookingBottomSheet';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const navigationRef = createNavigationContainerRef();

const LINKING_CONFIG = {
  prefixes: ['tapzacare://'],
  config: {
    screens: {
      MainTabs: {
        screens: {
          home: 'home',
          bookings: 'bookings',
          prescriptions: 'prescriptions',
          profile: 'profile',
        },
      },
      DoctorDetail: 'doctor/:doctorId',
      PrescriptionDetail: 'prescription/:prescriptionId',
      AdminConfig: 'admin',
    },
  },
};

function HomeTabRoute({navigation}) {
  const stackNav = useNavigation();
  return (
    <HomeScreen
      onNavigateTab={target => navigation.navigate(target)}
      onOpenDoctorDetail={doctor =>
        stackNav.navigate('DoctorDetail', {doctorId: doctor.id})
      }
    />
  );
}

function BookingsTabRoute() {
  const stackNav = useNavigation();
  return (
    <BookingsScreen
      onOpenDoctorDetail={doctor =>
        stackNav.navigate('DoctorDetail', {doctorId: doctor.id})
      }
    />
  );
}

function PrescriptionsTabRoute() {
  const stackNav = useNavigation();
  return (
    <PrescriptionsScreen
      onOpenPrescription={rx =>
        stackNav.navigate('PrescriptionDetail', {prescriptionId: rx.id})
      }
    />
  );
}

function ProfileTabRoute() {
  const stackNav = useNavigation();
  return (
    <ProfileScreen
      onOpenAdminEditor={() => stackNav.navigate('AdminConfig')}
    />
  );
}

function getTabComponent(screen) {
  switch (screen) {
    case 'home':
      return HomeTabRoute;
    case 'bookings':
      return BookingsTabRoute;
    case 'prescriptions':
      return PrescriptionsTabRoute;
    case 'profile':
      return ProfileTabRoute;
    default:
      return HomeTabRoute;
  }
}

function ConfigDrivenTabs() {
  const theme = useTheme();
  const {language, t} = useI18n();
  const {config} = useAppState();

  const tabsKey = useMemo(
    () => config.tabs.map(tab => `${tab.id}:${tab.screen}`).join('|'),
    [config.tabs],
  );

  const resolveTabLabel = (screen, configLabel) => {
    if (language === 'en') {
      return configLabel;
    }
    switch (screen) {
      case 'home':
        return t.tabHome;
      case 'bookings':
        return t.tabBookings;
      case 'prescriptions':
        return t.tabPrescriptions;
      case 'profile':
        return t.tabProfile;
      default:
        return configLabel;
    }
  };

  return (
    <Tab.Navigator
      key={tabsKey}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          minHeight: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
        },
      }}>
      {config.tabs.map(tabCfg => (
        <Tab.Screen
          key={tabCfg.id}
          name={tabCfg.screen}
          component={getTabComponent(tabCfg.screen)}
          options={{
            tabBarLabel: resolveTabLabel(tabCfg.screen, tabCfg.label),
            tabBarIcon: ({color}) => (
              <AppIcon name={tabCfg.icon} color={color} size={22} />
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
}

function DoctorDetailRoute({route, navigation}) {
  return (
    <DoctorDetailScreen
      doctorId={route.params.doctorId}
      onGoBack={() => navigation.goBack()}
    />
  );
}

function PrescriptionDetailRoute({route, navigation}) {
  return (
    <PrescriptionDetailScreen
      prescriptionId={route.params.prescriptionId}
      onGoBack={() => navigation.goBack()}
    />
  );
}

function AdminConfigRoute({navigation}) {
  return <AdminConfigScreen onGoBack={() => navigation.goBack()} />;
}

export function AppNavigator() {
  const theme = useTheme();

  const handleNavigateToBookings = () => {
    if (navigationRef.isReady()) {
      navigationRef.navigate('MainTabs', {screen: 'bookings'});
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />
      <NavigationContainer ref={navigationRef} linking={LINKING_CONFIG}>
        <Stack.Navigator screenOptions={{headerShown: false}}>
          <Stack.Screen name="MainTabs" component={ConfigDrivenTabs} />
          <Stack.Screen name="DoctorDetail" component={DoctorDetailRoute} />
          <Stack.Screen
            name="PrescriptionDetail"
            component={PrescriptionDetailRoute}
          />
          <Stack.Screen name="AdminConfig" component={AdminConfigRoute} />
        </Stack.Navigator>
      </NavigationContainer>
      <BookingBottomSheet onNavigateToBookings={handleNavigateToBookings} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});


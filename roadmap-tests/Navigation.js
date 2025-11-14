import React, { useState, useEffect, useContext } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  useColorScheme,
} from 'react-native';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import RoadmapScreen from './screens/RoadmapScreen';
import InterviewScreen from './screens/InterviewSkillsScreen';
import InterviewQuestionsScreen from './screens/InterviewQuestionsScreen'
import SkillDetailScreen from './screens/SkillDetailScreen';
// import RoadmapDetailScreen from './RoadmapDetailScreen'; // Make sure this exists
// import HomeScreen from './HomeScreen'; // Updated to include navigation
import RoadmapHomeScreen from './screens/RoadmapHomeScreen';
import SearchScreen from './screens/SearchScreen';  
import AboutScreen from './screens/AboutScreen';
import SettingsScreen from './screens/SettingsScreen';
import InterviewHomeScreen from './screens/InterviewDomainsScreen';
import { ThemeContext } from './ThemeContext';

const Stack = createNativeStackNavigator();   
const Tab = createBottomTabNavigator();
import {
  SafeAreaProvider,
  SafeAreaInsetsContext,
} from 'react-native-safe-area-context';

// 🧱 Home Stack with Detail Screen
function HomeStack() {
  const { theme } = useContext(ThemeContext);
  const d = theme === 'dark';
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: {
          backgroundColor: '#111', // ✅ fixes transition background
        },
        headerStyle: {
          backgroundColor: d ? '#111' : '#fff',
          elevation: 0, // Android: removes shadow
          shadowOpacity: 0, // iOS: removes shadow
          borderBottomWidth: 0, // iOS: removes border
        },
        headerTintColor: d ? '#fff' : '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen
        name="HomeMain"
        component={RoadmapHomeScreen}
        options={{ title: 'Home', headerShown: false }}
      />
      <Stack.Screen
        name="RoadmapDetail"
        component={RoadmapScreen}
        options={({ route }) => ({
          headerShown: true,
          title: route.params?.roadmapTitle || 'Roadmap',
          presentation: 'card',
        })}
      />
      <Stack.Screen
        name="SkillDetail"
        component={SkillDetailScreen}
        options={{
          title: 'Skill Details',
        }}
      />
      <Stack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{
          headerShown: true,
          title: 'Settings',
          presentation: 'card',
        }}
      />
      <Stack.Screen
        name="AboutScreen"
        component={AboutScreen}
        options={{
          headerShown: true,
          title: 'About',
          presentation: 'card',
        }}
      />
    </Stack.Navigator>
  );
}

function SearchStack() {
  const { theme } = useContext(ThemeContext);
  const d = theme === 'dark';
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: {
          backgroundColor: d ? '#111' : '#fff', // ✅ fixes transition background
        },
        headerStyle: {
          backgroundColor: d ? '#111' : '#fff',
          elevation: 0, // Android: removes shadow
          shadowOpacity: 0, // iOS: removes shadow
          borderBottomWidth: 0, // iOS: removes border
        },
        headerTintColor: d ? '#fff' : '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen
        name="SearchMain"
        component={SearchScreen}
        options={{ title: 'Search', headerShown: false }}
      />
      <Stack.Screen
        name="SkillDetail"
        component={SkillDetailScreen}
        options={{
          title: 'Skill Details',
        }}
      />
      <Stack.Screen
        name="RoadmapScreen"
        component={RoadmapScreen}
        options={({ route }) => {
          console.log(route);
          ({
            headerShown: true,
            title: route.params?.roadmapTitle || 'Roadmap',
            presentation: 'card',
          });
        }}
      />
      <Stack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{
          headerShown: true,
          title: 'Settings',
          presentation: 'card',
        }}
      />
      <Stack.Screen
        name="AboutScreen"
        component={AboutScreen}
        options={{
          headerShown: true,
          title: 'About',
          presentation: 'card',
        }}
      />
    </Stack.Navigator>
  );
}

function InterviewStack() {
  const { theme } = useContext(ThemeContext);
  const d = theme === 'dark';
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: {
          backgroundColor: '#111', // ✅ fixes transition background
        },
        headerStyle: {
          backgroundColor: d ? '#111' : '#fff',
          elevation: 0, // Android: removes shadow
          shadowOpacity: 0, // iOS: removes shadow
          borderBottomWidth: 0, // iOS: removes border
        },
        headerTintColor: d ? '#fff' : '#000',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen
        name="InterviewMain"
        component={InterviewHomeScreen}
        options={{ title: 'Home', headerShown: false }}
      />
      <Stack.Screen
        name="SettingsScreen"
        component={SettingsScreen}
        options={{
          headerShown: true,
          title: 'Settings',
          presentation: 'card',
        }}
      />
      <Stack.Screen
        name="InterviewScreen"
        component={InterviewScreen}
        options={({ route }) => ({
          headerShown: true,
          title: route.params?.roadmapTitle || 'Roadmap',
          presentation: 'card',
        })}
      />
       <Stack.Screen
        name="InterviewQuestionsScreen"
        component={InterviewQuestionsScreen}
        options={({ route }) => ({
          headerShown: true,
          title: route.params?.roadmapTitle || 'React Interview',
          presentation: 'card',
        })}
      />
      <Stack.Screen
        name="SkillDetail"
        component={SkillDetailScreen}
        options={{
          title: 'Skill Details',
        }}
      />
      <Stack.Screen
        name="AboutScreen"
        component={AboutScreen}
        options={{
          headerShown: true,
          title: 'About',
          presentation: 'card',
        }}
      />
    </Stack.Navigator>
  );
}

// 🚀 Main App with Bottom Tabs
export default function Navigation() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const d = theme === 'dark';

  return (
    <SafeAreaProvider>
      <SafeAreaInsetsContext.Consumer>
        {(insets) => (
          <NavigationContainer theme={d ? DarkTheme : DefaultTheme}>
           <StatusBar
  style={d ? 'light' : 'dark'}
  backgroundColor={d ? '#111' : '#fff'}
  translucent={false}
/>
            <Tab.Navigator
              // initialRouteName="Search"
              screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                  height: 80,
                  paddingTop: 10,
                  backgroundColor: d ? '#222' : '#fff',
                  borderColor: d ? '#222' : '#fff',
                },
                tabBarIcon: ({ focused, color, size }) => {
                  let iconName;

                  if (route.name === 'Roadmaps') {
                    iconName = focused ? 'map' : 'map-outline';
                  } else if (route.name === 'Search') {
                    iconName = focused ? 'search' : 'search-outline';
                  } else if (route.name === 'Interview') {
                    iconName = focused ? 'book' : 'book-outline';
                  } else if(route.name === 'Favorites'){
                    iconName = focused ? 'bookmark' : 'bookmark-outline';
                  }

                  return (
                    <Ionicons
                      name={iconName}
                      size={size}
                      color={
                        focused ? (d ? '#ddd' : '#000') : d ? '#666' : '#aaa'
                      }
                    />
                  );
                },
                tabBarLabel: ({ focused, color }) => (
                  <Text
                    style={{
                      color: focused
                        ? d
                          ? '#ddd'
                          : '#000'
                        : d 
                        ? '#666'
                        : '#aaa',
                      fontWeight: focused ? 'bold' : 'normal',
                      fontSize: 12,
                    }}>
                    {route.name}
                  </Text>
                ), 
                tabBarActiveTintColor: '#222',
                tabBarInactiveTintColor: '#888',
              })}>
              <Tab.Screen name="Interview" component={InterviewStack} />
              <Tab.Screen name="Search" component={SearchStack} />
              <Tab.Screen name="Roadmaps" component={HomeStack} />
            </Tab.Navigator>
          </NavigationContainer>
        )}
      </SafeAreaInsetsContext.Consumer>
    </SafeAreaProvider>
  );
}

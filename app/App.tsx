import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as React from 'react';
import Ex01 from './Ex01';
import Ex02 from './Ex02';
import Ex03 from './Ex03';
import Ex04 from './Ex04';
import Ex05 from './Ex05';
import Ex07 from './Ex07';
import Ex08 from './Ex08';

import Index from './index';

export type RootStackParamList = {
    Index: undefined;
    Ex01: undefined;
    Ex02: undefined;
    Ex03: undefined;
    Ex04: undefined;
    Ex05: undefined;
    Ex07: undefined;
    Ex08: undefined;


};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Index">
                <Stack.Screen name="Index" component={Index} options={{ title: 'Menu Bài Tập' }} />
                <Stack.Screen name="Ex01" component={Ex01} options={{ title: 'Bài 1' }} />
                <Stack.Screen name="Ex02" component={Ex02} options={{ title: 'Bài 2' }} />
                <Stack.Screen name="Ex03" component={Ex03} options={{ title: 'Bài 3' }} />
                <Stack.Screen name="Ex04" component={Ex04} options={{ title: 'Bài 4' }} />
                <Stack.Screen name="Ex05" component={Ex05} options={{ title: 'Bài 5+6' }} />
                <Stack.Screen name="Ex07" component={Ex07} options={{ title: 'Bài 7' }} />
                <Stack.Screen name="Ex08" component={Ex08} options={{ title: 'Bài 8' }} />

            </Stack.Navigator>
        </NavigationContainer>
    );
}

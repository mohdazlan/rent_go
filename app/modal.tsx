import { View, Text } from 'react-native';
import React from 'react';
import { Stack, router } from 'expo-router';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Feather } from '@expo/vector-icons';

const Modal = () => {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Stack.Screen
        options={{
          headerTitle: 'Modal',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <Feather name="x" size={24} />
            </TouchableOpacity>
          ),
        }}
      />
      <Text>Modal</Text>
    </View>
  );
};

export default Modal;

import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

const Page = () => {
  const [searchText, setSearchText] = useState('');

  const navigationItems = [
    { icon: 'search', label: 'Cari Barang' },
    { icon: 'cube', label: 'Barang Saya' },
    { icon: 'calendar', label: 'Tempahan Saya' },
    { icon: 'heart', label: 'Kegemaran' },
    { icon: 'chatbubble', label: 'Chat' },
    { icon: 'star', label: 'Ulasan Saya' },
    { icon: 'person', label: 'Profil' },
  ];

  const sampleItems = [
    {
      id: 1,
      title: 'Buku Business Math',
      subtitle: 'Buku matematik perniagaan untuk pelajar',
      location: 'Kamsis Blok D',
      owner: 'Ahmad Rahman',
      rating: 5.0,
      reviews: 1,
      price: 'RM5/hari',
      available: true,
    },
    {
      id: 2,
      title: 'Kamera DSLR Canon',
      subtitle: 'Kamera profesional untuk fotografi',
      location: 'Kolej Kediaman',
      owner: 'Sarah Lee',
      rating: 4.8,
      reviews: 12,
      price: 'RM15/hari',
      available: true,
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9fafb' }}>
      <StatusBar barStyle="light-content" backgroundColor="#6E7CFB" />
      
      {/* Header */}
      <View style={{ 
        backgroundColor: '#6E7CFB', 
        paddingHorizontal: 16, 
        paddingVertical: 24, 
        borderBottomLeftRadius: 16, 
        borderBottomRightRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>RentN'GO</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <TouchableOpacity>
              <Ionicons name="notifications" size={20} color="white" />
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={{ color: 'white', fontSize: 14 }}>Keluar</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={{ color: 'white', fontSize: 14, opacity: 0.9 }}>
          Selamat datang, SITI AISYAH
        </Text>
      </View>

      <ScrollView style={{ flex: 1 }}>
        {/* Navigation Icons Row */}
        <View style={{ backgroundColor: '#EAE9FF', marginHorizontal: 16, marginTop: 16, borderRadius: 12, padding: 12 }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {navigationItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{ 
                  alignItems: 'center', 
                  marginHorizontal: 8, 
                  paddingVertical: 8, 
                  paddingHorizontal: 12, 
                  borderRadius: 8, 
                  backgroundColor: 'white',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                }}
              >
                <Ionicons name={item.icon as any} size={20} color="#6E7CFB" />
                <Text style={{ fontSize: 10, color: '#6b7280', marginTop: 4, textAlign: 'center' }}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Search Section */}
        <View style={{ 
          backgroundColor: 'white', 
          marginHorizontal: 16, 
          marginTop: 16, 
          borderRadius: 12, 
          padding: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 2,
        }}>
          {/* Search Input */}
          <View style={{ 
            flexDirection: 'row', 
            alignItems: 'center', 
            backgroundColor: '#f3f4f6', 
            borderRadius: 8, 
            paddingHorizontal: 12, 
            paddingVertical: 12, 
            marginBottom: 16 
          }}>
            <Ionicons name="search" size={20} color="#6E7CFB" />
            <TextInput
              placeholder="Cari barang..."
              value={searchText}
              onChangeText={setSearchText}
              style={{ flex: 1, marginLeft: 8, color: '#374151' }}
            />
          </View>

          {/* Search Button */}
          <TouchableOpacity style={{ 
            backgroundColor: '#6E7CFB', 
            borderRadius: 8, 
            paddingVertical: 12, 
            alignItems: 'center' 
          }}>
            <Text style={{ color: 'white', fontWeight: '600' }}>Cari</Text>
          </TouchableOpacity>
        </View>

        {/* Items List */}
        <View style={{ paddingHorizontal: 16, marginTop: 24 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1f2937', marginBottom: 16 }}>
            Barang Tersedia
          </Text>
          
          {sampleItems.map((item) => (
            <View key={item.id} style={{ 
              backgroundColor: 'white', 
              borderRadius: 12, 
              marginBottom: 16, 
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
              padding: 12 
            }}>
              {/* Item Info */}
              <View style={{ padding: 12 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1f2937', marginBottom: 4 }}>
                  {item.title}
                </Text>
                <Text style={{ color: '#6b7280', fontSize: 14, marginBottom: 12 }}>
                  {item.subtitle}
                </Text>
                
                {/* Meta Info */}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                  <Ionicons name="location" size={14} color="#6E7CFB" />
                  <Text style={{ color: '#6b7280', fontSize: 12, marginLeft: 4 }}>{item.location}</Text>
                  <Ionicons name="person" size={14} color="#6E7CFB" style={{ marginLeft: 16 }} />
                  <Text style={{ color: '#6b7280', fontSize: 12, marginLeft: 4 }}>{item.owner}</Text>
                </View>
                
                {/* Rating */}
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={{ color: '#6b7280', fontSize: 12, marginLeft: 4 }}>
                    {item.rating} ({item.reviews} ulasan)
                  </Text>
                </View>
                
                {/* Price and Availability */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <Text style={{ color: '#10b981', fontWeight: 'bold' }}>{item.price}</Text>
                  <View style={{ 
                    paddingHorizontal: 8, 
                    paddingVertical: 4, 
                    borderRadius: 12, 
                    backgroundColor: item.available ? '#dcfce7' : '#fef2f2' 
                  }}>
                    <Text style={{ 
                      fontSize: 12, 
                      color: item.available ? '#166534' : '#dc2626' 
                    }}>
                      {item.available ? 'Tersedia' : 'Tidak Tersedia'}
                    </Text>
                  </View>
                </View>
                
                {/* Action Buttons */}
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity style={{ 
                    flex: 1, 
                    backgroundColor: '#fce7f3', 
                    borderRadius: 8, 
                    paddingVertical: 8, 
                    alignItems: 'center' 
                  }}>
                    <Ionicons name="heart" size={16} color="#EC4899" />
                    <Text style={{ color: '#be185d', fontSize: 12, marginTop: 2 }}>Suka</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={{ 
                    flex: 1, 
                    backgroundColor: '#f3e8ff', 
                    borderRadius: 8, 
                    paddingVertical: 8, 
                    alignItems: 'center' 
                  }}>
                    <Ionicons name="calendar" size={16} color="#8A62E7" />
                    <Text style={{ color: '#7c3aed', fontSize: 12, marginTop: 2 }}>Tempah</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={{ 
                    flex: 1, 
                    backgroundColor: '#dcfce7', 
                    borderRadius: 8, 
                    paddingVertical: 8, 
                    alignItems: 'center' 
                  }}>
                    <Ionicons name="chatbubble" size={16} color="#10B981" />
                    <Text style={{ color: '#059669', fontSize: 12, marginTop: 2 }}>Chat</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={{ 
                    flex: 1, 
                    backgroundColor: '#fef3c7', 
                    borderRadius: 8, 
                    paddingVertical: 8, 
                    alignItems: 'center' 
                  }}>
                    <Ionicons name="star" size={16} color="#F59E0B" />
                    <Text style={{ color: '#d97706', fontSize: 12, marginTop: 2 }}>Ulasan</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Page;
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2; 


const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: '$99.99',
    originalPrice: '$129.99',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    rating: 4.5,
    reviews: 128,
    category: 'Electronics'
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '$299.99',
    originalPrice: '$399.99',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    rating: 4.8,
    reviews: 89,
    category: 'Electronics'
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    price: '$79.99',
    originalPrice: '$99.99',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop',
    rating: 4.3,
    reviews: 156,
    category: 'Accessories'
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    price: '$149.99',
    originalPrice: '$199.99',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop',
    rating: 4.6,
    reviews: 203,
    category: 'Electronics'
  },
  {
    id: 5,
    name: 'Phone Case',
    price: '$24.99',
    originalPrice: '$34.99',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop',
    rating: 4.2,
    reviews: 67,
    category: 'Accessories'
  },
  {
    id: 6,
    name: 'Gaming Mouse',
    price: '$59.99',
    originalPrice: '$79.99',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop',
    rating: 4.7,
    reviews: 91,
    category: 'Gaming'
  },
  {
    id: 7,
    name: 'Mechanical Keyboard',
    price: '$129.99',
    originalPrice: '$179.99',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=300&fit=crop',
    rating: 4.4,
    reviews: 142,
    category: 'Gaming'
  },
  {
    id: 8,
    name: 'Wireless Earbuds',
    price: '$79.99',
    originalPrice: '$119.99',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop',
    rating: 4.6,
    reviews: 98,
    category: 'Electronics'
  },
  {
    id: 9,
    name: 'Laptop Stand',
    price: '$49.99',
    originalPrice: '$69.99',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop',
    rating: 4.1,
    reviews: 73,
    category: 'Accessories'
  },
  {
    id: 10,
    name: 'Gaming Chair',
    price: '$199.99',
    originalPrice: '$299.99',
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop',
    rating: 4.3,
    reviews: 156,
    category: 'Furniture'
  },
  {
    id: 11,
    name: 'USB-C Hub',
    price: '$39.99',
    originalPrice: '$59.99',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    rating: 4.0,
    reviews: 45,
    category: 'Accessories'
  },
  {
    id: 12,
    name: 'Monitor Stand',
    price: '$89.99',
    originalPrice: '$129.99',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop',
    rating: 4.5,
    reviews: 87,
    category: 'Furniture'
  }
];

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: string;
    originalPrice: string;
    image: string;
    rating: number;
    reviews: number;
    category: string;
  };
}

function ProductCard({ product }: ProductCardProps) {
  const handleProductPress = () => {
    router.push('/product-detail');
  };

  return (
    <TouchableOpacity style={styles.productCard} onPress={handleProductPress}>
      <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
      <View style={styles.productInfo}>
        <ThemedText style={styles.productName} numberOfLines={2}>
          {product.name}
        </ThemedText>
        <View style={styles.priceContainer}>
          <ThemedText style={styles.productPrice}>{product.price}</ThemedText>
          <ThemedText style={styles.originalPrice}>{product.originalPrice}</ThemedText>
        </View>
        <TouchableOpacity style={styles.buyButton}>
          <ThemedText style={styles.buyButtonText}>Buy</ThemedText>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export default function ShoppingApp() {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentScreen, setCurrentScreen] = useState('home');

  // Filter products based on search query
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderHomeScreen = () => (
    <>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
          <TextInput 
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#666"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Products Grid */}
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.productsGrid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </View>
      </ScrollView>
    </>
  );

  const renderCartScreen = () => (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <ThemedText type="title" style={styles.screenTitle}>Shopping Cart</ThemedText>
      <View style={styles.emptyState}>
        <Ionicons name="cart-outline" size={80} color="#ccc" />
        <ThemedText style={styles.emptyText}>Your cart is empty</ThemedText>
        <ThemedText style={styles.emptySubText}>Add some products to get started</ThemedText>
      </View>
    </ScrollView>
  );

  const renderChatScreen = () => (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <ThemedText type="title" style={styles.screenTitle}>Messages</ThemedText>
      <View style={styles.emptyState}>
        <Ionicons name="chatbubble-outline" size={80} color="#ccc" />
        <ThemedText style={styles.emptyText}>No messages yet</ThemedText>
        <ThemedText style={styles.emptySubText}>Start a conversation with our support team</ThemedText>
      </View>
    </ScrollView>
  );

  const renderSettingsScreen = () => (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <ThemedText type="title" style={styles.screenTitle}>Settings</ThemedText>
      <View style={styles.settingsContainer}>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="person-outline" size={24} color="#2d5a2d" />
          <ThemedText style={styles.settingText}>Profile</ThemedText>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="notifications-outline" size={24} color="#2d5a2d" />
          <ThemedText style={styles.settingText}>Notifications</ThemedText>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="card-outline" size={24} color="#2d5a2d" />
          <ThemedText style={styles.settingText}>Payment Methods</ThemedText>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="location-outline" size={24} color="#2d5a2d" />
          <ThemedText style={styles.settingText}>Addresses</ThemedText>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingItem}>
          <Ionicons name="help-circle-outline" size={24} color="#2d5a2d" />
          <ThemedText style={styles.settingText}>Help & Support</ThemedText>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="heart-outline" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <ThemedText style={styles.headerMainTitle}>Shopping</ThemedText>
          <ThemedText style={styles.headerSubTitle}>Time</ThemedText>
        </View>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="person-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Dynamic Content */}
      {currentScreen === 'home' && renderHomeScreen()}
      {currentScreen === 'cart' && renderCartScreen()}
      {currentScreen === 'chat' && renderChatScreen()}
      {currentScreen === 'settings' && renderSettingsScreen()}

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={[styles.navItem, currentScreen === 'home' && styles.activeNavItem]}
          onPress={() => setCurrentScreen('home')}
        >
          <Ionicons name="home" size={24} color={currentScreen === 'home' ? '#2d5a2d' : 'white'} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, currentScreen === 'cart' && styles.activeNavItem]}
          onPress={() => setCurrentScreen('cart')}
        >
          <Ionicons name="cart" size={24} color={currentScreen === 'cart' ? '#2d5a2d' : 'white'} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, currentScreen === 'chat' && styles.activeNavItem]}
          onPress={() => setCurrentScreen('chat')}
        >
          <Ionicons name="chatbubble" size={24} color={currentScreen === 'chat' ? '#2d5a2d' : 'white'} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.navItem, currentScreen === 'settings' && styles.activeNavItem]}
          onPress={() => setCurrentScreen('settings')}
        >
          <Ionicons name="settings" size={24} color={currentScreen === 'settings' ? '#2d5a2d' : 'white'} />
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8f0', // Light green background
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#2d5a2d', // Dark green header
  },
  headerIcon: {
    padding: 8,
  },
  headerTitle: {
    alignItems: 'center',
  },
  headerMainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubTitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.8,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2d5a2d',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 100, // Space for bottom nav
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: cardWidth,
    backgroundColor: '#e8f5e8', // Light green card background
    borderRadius: 15,
    marginBottom: 20,
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    elevation: 3,
  },
  productImage: {
    width: '100%',
    height: cardWidth * 0.7,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  productInfo: {
    padding: 15,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    lineHeight: 20,
    color: '#2d5a2d',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d5a2d',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  buyButton: {
    backgroundColor: '#2d5a2d',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  buyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#2d5a2d',
    paddingVertical: 15,
    paddingBottom: 35, // Account for safe area
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navItem: {
    padding: 8,
  },
  activeNavItem: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  screenTitle: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#2d5a2d',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    color: '#2d5a2d',
  },
  emptySubText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  settingsContainer: {
    backgroundColor: 'white',
    borderRadius: 15,
    marginHorizontal: 20,
    paddingVertical: 10,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingText: {
    flex: 1,
    fontSize: 16,
    marginLeft: 15,
    color: '#2d5a2d',
  },
});

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

// Sample product data (in a real app, this would come from props or API)
const productData = {
  id: 1,
  name: 'Wireless Headphones',
  price: '$99.99',
  originalPrice: '$129.99',
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  rating: 4.5,
  reviews: 128,
  category: 'Electronics',
  description: 'Premium wireless headphones with noise cancellation, 30-hour battery life, and crystal-clear sound quality. Perfect for music lovers and professionals.',
  features: [
    'Active Noise Cancellation',
    '30-hour battery life',
    'Quick charge (5 min = 3 hours)',
    'Premium sound quality',
    'Comfortable over-ear design',
    'Bluetooth 5.0 connectivity'
  ]
};

export default function ProductDetail() {
  const [quantity, setQuantity] = useState(1);
  const params = useLocalSearchParams();

  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerIcon} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={styles.headerTitle}>
          <ThemedText style={styles.headerMainTitle}>{productData.name}</ThemedText>
          <ThemedText style={styles.headerSubTitle}>{productData.category}</ThemedText>
        </View>
        <TouchableOpacity style={styles.headerIcon}>
          <Ionicons name="person-outline" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: productData.image }} style={styles.productImage} resizeMode="cover" />
          <TouchableOpacity style={styles.imageNavLeft}>
            <Ionicons name="chevron-back" size={24} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.imageNavRight}>
            <Ionicons name="chevron-forward" size={24} color="white" />
          </TouchableOpacity>
          <View style={styles.imageDots}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <ThemedText style={styles.productName}>{productData.name}</ThemedText>
          <ThemedText style={styles.productSubtitle}>{productData.category}</ThemedText>
          
          <ThemedText style={styles.sectionTitle}>Description:</ThemedText>
          <ThemedText style={styles.description}>{productData.description}</ThemedText>

          <ThemedText style={styles.sectionTitle}>Features:</ThemedText>
          {productData.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={16} color="#2d5a2d" />
              <ThemedText style={styles.featureText}>{feature}</ThemedText>
            </View>
          ))}

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <ThemedText style={styles.quantityLabel}>Total:</ThemedText>
            <View style={styles.quantitySelector}>
              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={() => handleQuantityChange(-1)}
              >
                <Ionicons name="remove" size={20} color="#2d5a2d" />
              </TouchableOpacity>
              <ThemedText style={styles.quantityText}>{quantity}</ThemedText>
              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={() => handleQuantityChange(1)}
              >
                <Ionicons name="add" size={20} color="#2d5a2d" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Price and Buy Button */}
          <View style={styles.priceSection}>
            <ThemedText style={styles.price}>{productData.price}</ThemedText>
            <TouchableOpacity style={styles.buyButton}>
              <ThemedText style={styles.buyButtonText}>BUY</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8f0',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: '#2d5a2d',
  },
  headerIcon: {
    padding: 8,
  },
  headerTitle: {
    alignItems: 'center',
  },
  headerMainTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubTitle: {
    fontSize: 14,
    color: 'white',
    opacity: 0.8,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
  },
  productImage: {
    width: width - 80,
    height: width - 80,
    borderRadius: 10,
  },
  imageNavLeft: {
    position: 'absolute',
    left: 10,
    top: '50%',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  imageNavRight: {
    position: 'absolute',
    right: 10,
    top: '50%',
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 20,
    padding: 8,
  },
  imageDots: {
    flexDirection: 'row',
    marginTop: 15,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#2d5a2d',
  },
  productInfo: {
    padding: 20,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d5a2d',
    marginBottom: 5,
  },
  productSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d5a2d',
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 14,
    marginLeft: 10,
    color: '#333',
  },
  quantitySection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 30,
    marginBottom: 20,
  },
  quantityLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d5a2d',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 5,
  },
  quantityButton: {
    padding: 10,
  },
  quantityText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2d5a2d',
    marginHorizontal: 20,
  },
  priceSection: {
    alignItems: 'center',
    marginTop: 20,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2d5a2d',
    marginBottom: 20,
  },
  buyButton: {
    backgroundColor: '#2d5a2d',
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 60,
    width: '100%',
    alignItems: 'center',
  },
  buyButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

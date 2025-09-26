import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';


type Order = {
  id: string;
  title: string;
  price: string;
  year?: string;
  details?: string;
  location: string;
  image: any;
};

const ordersData: Order[] = [
  {
    id: '1',
    title: 'Maruti Suzuki Dzire 2009',
    price: '₹ 2,50,000',
    details: '2009 - 150,000km',
    location: 'Baner, Pune',
    image: require('../assets/images/car.jpg'), // replace with your image
  },
  {
    id: '2',
    title: 'Watch',
    price: '₹ 50,000',
    year: '2024',
    location: 'Baner, Pune',
    image: require('../assets/images/watch.jpg'), // replace with your image
  },
];

const MyOrdersScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState<'Active' | 'Scheduled' | 'Expired'>(
    'Active'
  );

  const renderOrderCard = ({ item }: { item: Order }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.title}>
          {item.title} {item.details || item.year}
        </Text>
        <View style={styles.locationRow}>
          <Icon name="map-marker" size={14} color="#666" />
          <Text style={styles.location}>{item.location}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {['Active', 'Scheduled', 'Expired'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              activeTab === tab && styles.tabButtonActive,
            ]}
            onPress={() => setActiveTab(tab as any)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.tabTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={ordersData}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderCard}
        contentContainerStyle={styles.listContainer}
        numColumns={2}
      />
    </View>
  );
};

export default MyOrdersScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    backgroundColor: '#fff',
    elevation: 2,
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 15,
  },
  tabButton: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    marginHorizontal: 5,
    backgroundColor: '#fff',
  },
  tabButtonActive: {
    backgroundColor: '#1D6D99',
    borderColor: '#1D6D99',
  },
  tabText: { fontSize: 14, color: '#333' },
  tabTextActive: { color: '#fff', fontWeight: '600' },
  listContainer: { paddingHorizontal: 10, paddingBottom: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    margin: 8,
    flex: 1,
    overflow: 'hidden',
    elevation: 2,
  },
  cardImage: { width: '100%', height: 120, resizeMode: 'cover' },
  cardContent: { padding: 10 },
  price: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  title: { fontSize: 12, color: '#444', marginBottom: 6 },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  location: { fontSize: 12, color: '#666', marginLeft: 4 },
});

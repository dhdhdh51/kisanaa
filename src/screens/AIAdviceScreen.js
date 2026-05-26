import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const AIAdviceScreen = ({navigation}) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Salah</Text>
        <View style={{width: 24}} />
      </View>
      <View style={styles.body}>
        <Text style={styles.emoji}>🌾</Text>
        <Text style={styles.title}>Apne khet ki details dekho</Text>
        <Text style={styles.sub}>Field detail mein fertilizer aur paani ki poori salah milegi</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F1F8E9'},
  header: {
    backgroundColor: '#2E7D32', paddingTop: 52, paddingBottom: 16,
    paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  headerTitle: {color: '#fff', fontSize: 17, fontWeight: '700'},
  body: {flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32},
  emoji: {fontSize: 64, marginBottom: 16},
  title: {fontSize: 18, fontWeight: '700', color: '#212121', textAlign: 'center'},
  sub: {fontSize: 14, color: '#757575', textAlign: 'center', marginTop: 8},
});

export default AIAdviceScreen;

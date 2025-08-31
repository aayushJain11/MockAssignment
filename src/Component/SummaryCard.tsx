import React from 'react';
import { View, Text, StyleSheet, Image, ViewStyle } from 'react-native';

interface SummaryCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon?: any;
  borderColor?: string;
  style?: ViewStyle;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  unit = '',
  icon,
  borderColor = '#ddd',
  style,
}) => {
  return (
    <View style={[styles.card, { borderColor }, style]}>
      <View style={styles.headerRow}>
        {icon && <Image source={icon} style={styles.icon} />}
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>
        {value} <Text style={styles.unit}>{unit}</Text>
      </Text>
    </View>
  );
};

export default React.memo(SummaryCard);

const styles = StyleSheet.create({
  card: {
    width: '48%',
    height: 120,
    borderRadius: 16,
    borderWidth: 1,
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 12,
  },
  headerRow: {
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  icon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  unit: {
    fontSize: 14,
    fontWeight: '400',
  },
});

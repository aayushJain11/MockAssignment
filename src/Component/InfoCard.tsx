import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';

interface InfoCardProps {
  title: string;
  value: string | number;
  unit?: string;
  bgColor?: string;
  style?: ViewStyle;
  onPress?: () => void;
}

const InfoCard: React.FC<InfoCardProps> = ({
  title,
  value,
  unit = '',
  bgColor = '#eee',
  style,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, style, { borderColor: bgColor }]}
      activeOpacity={0.8}
    >
      <Text style={styles.title}>{title}</Text>
      <View style={[styles.valueContainer, { backgroundColor: bgColor }]}>
        <Text style={styles.value}>
          {value} <Text style={styles.unit}>{unit}</Text>
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(InfoCard);

const styles = StyleSheet.create({
  card: {
    width: 110,
    height: 75,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  valueContainer: {
    width: '100%',
    paddingVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    position: 'absolute',
    bottom: -10,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  unit: {
    fontSize: 14,
    fontWeight: '400',
  },
});

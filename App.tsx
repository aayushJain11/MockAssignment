import React, { useCallback } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icons from './src/Assets/icons';
import LinearGradient from 'react-native-linear-gradient';
import InfoCard from './src/Component/InfoCard';
import SummaryCard from './src/Component/SummaryCard';

const App = () => {
  const infoCards = [
    { title: 'Production', value: 3.53, unit: 'kw', bgColor: '#d6f0ff' },
    { title: 'DG Meter', value: 2.95, unit: 'kw', bgColor: '#c1d3c2' },
    { title: 'Grid', value: 2.95, unit: 'kw', bgColor: '#ffd8c2' },
  ];

  const renderInfoCard = useCallback(
    (card: any) => (
      <InfoCard
        key={card.title}
        title={card.title}
        value={card.value}
        unit={card.unit}
        bgColor={card.bgColor}
      />
    ),
    [],
  );
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#F9F9F3', 'white']}
        style={styles.gradientcontainer}
        locations={[0, 1]}
      >
        <View style={styles.Headercontainer}>
          <Image source={Icons.Location} style={styles.icon} />

          <View style={styles.textWrapper}>
            <Text style={styles.siteText}>Site 1</Text>
            <View style={styles.locationRow}>
              <Text style={styles.locationText}>Noida, Uttar Pradesh</Text>
              <Text style={styles.dropdownIcon}>▼</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.iconWrapper}>
            <Image source={Icons.Bell} style={styles.icon} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={{
            paddingBottom: 20,
            paddingHorizontal: 15,
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container2}>
            <Text style={styles.title}>Site Overview</Text>
            <View style={styles.durationBox}>
              <Text>2 Months</Text>
            </View>
          </View>

          <Image
            source={Icons.Home}
            style={styles.homeImage}
            resizeMode="contain"
          />

          <View style={styles.infoContainer}>
            {infoCards.map(card => renderInfoCard(card))}
          </View>

          <View style={styles.cardContainer}>
            <View style={styles.section}>
              <Image source={Icons.Sun} style={styles.middleIcon} />
              <View style={styles.textContainer}>
                <Text style={styles.label}>Solar Production</Text>
                <Text style={styles.value}>150.3 kWh</Text>
              </View>
            </View>
            <View style={{ borderColor: '#ECECEC', borderWidth: 1 }} />
            <View style={styles.section}>
              <Image source={Icons.Charge} style={styles.middleIcon} />
              <View style={styles.textContainer}>
                <Text style={styles.label}>Savings</Text>
                <Text style={styles.value}>65.2 kWh</Text>
              </View>
            </View>
          </View>

          <View style={styles.container3}>
            <Text style={styles.summaryTitle}>Summary</Text>
            <View style={styles.row}>
              <SummaryCard
                title="Inverter Metrics"
                value="6.5k"
                unit="Wh"
                icon={Icons.Matrics}
                borderColor="#f6a97d"
              />
              <SummaryCard
                title="DG Metrics"
                value="6.5k"
                unit="Wh"
                icon={Icons.Matrics}
                borderColor="#b2d8b2"
              />
            </View>
            <View style={styles.row}>
              <SummaryCard
                title="Money Saved"
                value="₹20,000"
                icon={Icons.Matrics}
                borderColor="#e6c7a7"
              />
              <SummaryCard
                title="CO₂ avoided"
                value="6.5k"
                unit="Wh"
                icon={Icons.Matrics}
                borderColor="#b2d8f6"
              />
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: '15%',
    backgroundColor: '#F9F9F3',
  },
  gradientcontainer: { flex: 1 },

  Headercontainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 15,
  },

  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },

  icon: { width: 40, height: 40 },

  textWrapper: { flex: 1, marginHorizontal: 12 },

  siteText: { fontSize: 16, fontWeight: 'bold', color: '#211e1e' },

  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },

  locationText: { fontSize: 14, color: '#8c8a81' },

  dropdownIcon: { marginLeft: 4, fontSize: 12, color: '#211e1e' },

  notificationDot: {
    width: 8,
    height: 8,
    backgroundColor: 'orange',
    borderRadius: 4,
    position: 'absolute',
    top: 6,
    right: 6,
  },

  container2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 50,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginTop: 10,
  },

  durationBox: { backgroundColor: '#F9F9F3', padding: 10, borderRadius: 20 },

  title: { fontSize: 18, fontWeight: '600', color: '#000' },

  homeImage: { height: 300, width: '100%', marginTop: '7%' },

  infoContainer: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-between',
  },

  container3: { marginTop: '5%' },

  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#000',
  },

  row: { flexDirection: 'row', justifyContent: 'space-between' },

  cardContainer: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginTop: '7%',
    justifyContent: 'space-between',
  },

  section: {
    flexDirection: 'row',
    marginTop: 10,
  },

  textContainer: { marginLeft: 10 },

  label: { fontSize: 14, color: 'gray' },

  value: { fontSize: 24, fontWeight: 'bold', marginTop: 5 },
  middleIcon: {
    width: 24,
    height: 24,
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import textStyles from '../textStyles';
import { useTranslation } from 'react-i18next';

const PostHarvestLoan = ({length,pledgeLength}:any) => {
    const {t} = useTranslation();
  return (
    <View style={styles.container}>
      <Text style={[textStyles.headingH6_5, styles.heading]}>
        {t("Post_harvest_loan")}
      </Text>
      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={[textStyles.headingH7, styles.cardText]}>{pledgeLength||25}</Text>
          <Text style={[textStyles.bodyB2, styles.cardSubText]}>{t("Pledges")}</Text>
        </View>
        <View style={styles.card}>
          <Text style={[textStyles.headingH7, styles.cardText]}>{length||10}</Text>
          <Text style={[textStyles.bodyB2, styles.cardSubText]}>{t("Warehouses")}</Text>
        </View>
      </View>
    </View>
  );
};

export default PostHarvestLoan;

const styles = StyleSheet.create({
  container: {
    padding: '4%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  heading: {
    color: '#1C1C1C',
    paddingVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#F5EBFF',
    width: '46%',
    borderRadius: 8,
    alignItems: 'center',
    paddingVertical: 16,
  },
  cardText: {
    color: '#1C1C1C',
    marginVertical: 6,
  },
  cardSubText: {
    color: '#1C1C1C',
    marginVertical: 6,
  },
});

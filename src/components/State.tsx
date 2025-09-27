import {useTranslation} from 'react-i18next';

const useTranslatedStates = () => {
  const {t} = useTranslation();

  const statesOfIndia = [
    {name: t('Andhra Pradesh'), id: 1},
    {name: t('Arunachal Pradesh'), id: 2},
    {name: t('Assam'), id: 3},
    {name: t('Bihar'), id: 4},
    {name: t('Chhattisgarh'), id: 5},
    {name: t('Goa'), id: 6},
    {name: t('Gujarat'), id: 7},
    {name: t('Haryana'), id: 8},
    {name: t('Himachal Pradesh'), id: 9},
    {name: t('Jharkhand'), id: 10},
    {name: t('Karnataka'), id: 11},
    {name: t('Kerala'), id: 12},
    {name: t('Madhya Pradesh'), id: 13},
    {name: t('Maharashtra'), id: 14},
    {name: t('Manipur'), id: 15},
    {name: t('Meghalaya'), id: 16},
    {name: t('Mizoram'), id: 17},
    {name: t('Nagaland'), id: 18},
    {name: t('Odisha'), id: 19},
    {name: t('Punjab'), id: 20},
    {name: t('Rajasthan'), id: 21},
    {name: t('Sikkim'), id: 22},
    {name: t('Tamil Nadu'), id: 23},
    {name: t('Telangana'), id: 24},
    {name: t('Tripura'), id: 25},
    {name: t('Uttar Pradesh'), id: 26},
    {name: t('Uttarakhand'), id: 27},
    {name: t('West Bengal'), id: 28},
    {name: t('Andaman and Nicobar Islands'), id: 29},
    {name: t('Chandigarh'), id: 30},
    {name: t('Dadra and Nagar Haveli and Daman and Diu'), id: 31},
    {name: t('Delhi'), id: 32},
    {name: t('Lakshadweep'), id: 33},
    {name: t('Puducherry'), id: 34},
    {name: t('New delhi'), id: 35},
  ];

  return statesOfIndia;
};

export default useTranslatedStates;

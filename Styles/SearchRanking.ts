import { StyleSheet } from 'react-native';

export const SearchRankingStyle = StyleSheet.create({
  rankingTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  rankingContainer: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankingNumber: {
    fontSize: 17,
    fontWeight: '600',
    width: 30,
  },
  rankingKeyword: {
    fontSize: 16,
    transform: [{translateY: -1}],
  },
});


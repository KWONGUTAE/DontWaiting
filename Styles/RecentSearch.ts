import { StyleSheet } from 'react-native';
import { Gray } from './Colors/Primary';

export const RecentSearchStyles = StyleSheet.create({
  clock_style: {
    marginRight: 16,
    color: Gray.GRAY4,
  },
  listContainer: {
    marginTop: 32,
  },
  recentSearchListHeader: {
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  recentSearchListTitle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  recentSearchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentSearchRightContainer: {
    borderColor: Gray.GRAY3,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent:
    'space-between',
    flex: 1,
    alignItems:'center',
    borderBottomWidth: 1,
  },
  recentSearchKeyword: {
    fontSize: 16,
    fontWeight: '600',
  },
  recentSearchMembers: {
    color: Gray.GRAY5,
  },
});

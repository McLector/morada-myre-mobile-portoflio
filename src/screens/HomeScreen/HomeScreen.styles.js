import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  header: {
    alignItems: 'center',
    marginBottom: 24,
  },

  avatar: {
    width: 130,
    height: 130,
    borderRadius: 65,
    marginBottom: 12,
  },

  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },

  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },

  bodyText: {
    fontSize: 14,
    lineHeight: 22,
  },

  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  skillBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },

  skillText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },

  projectItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
  },

  projectTitle: {
    fontSize: 16,
    fontWeight: '600',
  },

  projectDescription: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 20,
  },
});

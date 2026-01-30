import React from 'react';
import { View, Text } from 'react-native';
import styles from './ProjectDetailsScreen.styles';

export default function ProjectDetailsScreen({ route }) {
  const { project } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{project.title}</Text>
      <Text>{project.description}</Text>
    </View>
  );
}

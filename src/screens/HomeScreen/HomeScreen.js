import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  Pressable,
  Switch,
  Linking,
} from 'react-native';
import styles from './HomeScreen.styles';
import Card from '../../components/Card/Card';
import { profileData } from '../../data/profileData';
import { getTheme } from '../../theme/theme';

export default function HomeScreen({ isDark, setIsDark }) {
  const theme = getTheme(isDark);
  const { colors } = theme;

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require('../../../assets/profile.jpg')}
          style={styles.avatar}
        />

        <Text style={[styles.name, { color: colors.primary }]}>
          {profileData.name}
        </Text>

        <View style={styles.toggleRow}>
          <Text style={{ color: colors.textSecondary }}>
            Dark Mode
          </Text>
          <Switch value={isDark} onValueChange={setIsDark} />
        </View>
      </View>

      {/* ABOUT ME */}
      <Card style={{ backgroundColor: colors.cardPrimary }}>
        <Text style={[styles.sectionTitle, { color: colors.primary }]}>
          About Me
        </Text>
        <Text
          style={[
            styles.bodyText,
            { color: colors.textSecondary },
          ]}
        >
          {profileData.bio}
        </Text>
      </Card>

      {/* SKILLS */}
      <Card style={{ backgroundColor: colors.cardSecondary }}>
        <Text style={[styles.sectionTitle, { color: colors.primary }]}>
          Skills
        </Text>

        <View style={styles.skillsWrap}>
          {profileData.skills.map((skill) => (
            <View
              key={skill}
              style={[
                styles.skillBadge,
                { backgroundColor: colors.accent },
              ]}
            >
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* PROJECTS */}
      <Card style={{ backgroundColor: colors.cardTertiary }}>
        <Text style={[styles.sectionTitle, { color: colors.primary }]}>
          Projects
        </Text>

        <FlatList
          data={profileData.projects}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => Linking.openURL(item.link)}
              style={({ pressed }) => [
                styles.projectItem,
                {
                  borderColor: colors.border,
                  backgroundColor: pressed
                    ? colors.secondary + '20'
                    : 'transparent',
                },
              ]}
            >
              <Text
                style={[
                  styles.projectTitle,
                  { color: colors.secondary },
                ]}
              >
                {item.title}
              </Text>
              <Text
                style={[
                  styles.projectDescription,
                  { color: colors.textSecondary },
                ]}
              >
                {item.description}
              </Text>
            </Pressable>
          )}
        />
      </Card>
    </ScrollView>
  );
}

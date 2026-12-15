import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {SectionBackground} from '../common/SectionBackground';
import {SmartAvatar} from '../common/SmartAvatar';
import {AppIcon} from '../icons/AppIcon';

export function DoctorCarouselSection({
  section,
  doctors,
  onBookDoctor,
  onOpenDoctorDetail,
}) {
  const theme = useTheme();
  const {t} = useI18n();

  const entries = section.items.filter(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.doctorId === 'string',
  );

  const resolvedCards = entries
    .map(entry => {
      const doctor = doctors.find(d => d.id === entry.doctorId);
      if (!doctor) {
        return null;
      }
      return {entry, doctor};
    })
    .filter(Boolean);

  if (resolvedCards.length === 0) {
    return null;
  }

  return (
    <SectionBackground
      background={section.background}
      style={{paddingVertical: theme.spacing.md}}>
      {section.title ? (
        <Text
          style={[
            styles.sectionTitle,
            theme.typography.subtitle,
            {
              color: theme.colors.textPrimary,
              paddingHorizontal: theme.spacing.md,
              marginBottom: theme.spacing.sm,
            },
          ]}>
          {section.title}
        </Text>
      ) : null}

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.md,
          gap: theme.spacing.sm,
        }}>
        {resolvedCards.map(({entry, doctor}) => (
          <Pressable
            key={`${section.id}_${doctor.id}`}
            accessibilityRole="button"
            onPress={() => onOpenDoctorDetail(doctor)}
            style={({pressed}) => [
              styles.card,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.md,
                padding: theme.spacing.md,
                opacity: pressed ? 0.92 : 1,
              },
            ]}>
            <View style={[styles.topRow, {gap: theme.spacing.sm}]}>
              <SmartAvatar
                name={doctor.name}
                imageKey={doctor.photoKey}
                uri={doctor.photoUrl}
                size={52}
              />
              <View style={styles.infoCol}>
                {entry.highlightTag ? (
                  <View
                    style={[
                      styles.tag,
                      {
                        backgroundColor: theme.colors.secondarySoft,
                        borderRadius: theme.radii.xs,
                        paddingHorizontal: theme.spacing.xs,
                        paddingVertical: 2,
                        marginBottom: 4,
                      },
                    ]}>
                    <Text
                      numberOfLines={1}
                      style={[styles.tagText, {color: theme.colors.secondary}]}>
                      {entry.highlightTag}
                    </Text>
                  </View>
                ) : null}
                <Text
                  numberOfLines={1}
                  style={[
                    styles.docName,
                    theme.typography.body,
                    {color: theme.colors.textPrimary},
                  ]}>
                  {doctor.name}
                </Text>
                <Text
                  numberOfLines={1}
                  style={[
                    theme.typography.caption,
                    {color: theme.colors.textSecondary},
                  ]}>
                  {doctor.specialty}
                </Text>
              </View>
            </View>

            <View style={[styles.metaRow, {marginTop: theme.spacing.sm}]}>
              <View style={styles.slotBadge}>
                <AppIcon name="clock" color={theme.colors.primary} size={14} />
                <Text
                  numberOfLines={1}
                  style={[
                    theme.typography.caption,
                    {
                      color: theme.colors.primary,
                      fontWeight: '700',
                      marginLeft: 4,
                    },
                  ]}>
                  {entry.nextAvailableSlot}
                </Text>
              </View>

              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.textPrimary, fontWeight: '800'},
                ]}>
                ₹{doctor.feeInr}
              </Text>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => onBookDoctor(doctor)}
              style={({pressed}) => [
                styles.bookButton,
                {
                  backgroundColor: theme.colors.primarySoft,
                  borderColor: theme.colors.primary,
                  borderRadius: theme.radii.sm,
                  minHeight: theme.accessibility.minTouchTarget,
                  marginTop: theme.spacing.sm,
                  opacity: pressed ? 0.84 : 1,
                },
              ]}>
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.primary, fontWeight: '700'},
                ]}>
                {t.bookAppointment}
              </Text>
            </Pressable>
          </Pressable>
        ))}
      </ScrollView>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontWeight: '700',
  },
  card: {
    width: 268,
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoCol: {
    flex: 1,
  },
  tag: {
    alignSelf: 'flex-start',
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
  },
  docName: {
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  slotBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  bookButton: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});


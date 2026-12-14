import React, {useState} from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useAppState} from '../state/AppStateContext';
import {
  FESTIVAL_DIWALI_CONFIG,
  FESTIVAL_PONGAL_CONFIG,
  NORMAL_DAY_CONFIG,
} from '../mock/configs';
import {AppIcon} from '../components/icons/AppIcon';

export function AdminConfigScreen({onGoBack}) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const {config, applyCustomConfig} = useAppState();

  const [jsonText, setJsonText] = useState(() =>
    JSON.stringify(config, null, 2),
  );
  const [feedback, setFeedback] = useState(null);

  const handleApply = async () => {
    try {
      const parsed = JSON.parse(jsonText);
      await applyCustomConfig(parsed);
      setFeedback({
        tone: 'success',
        text: 'Live config applied! Switch to Home to see the updated layout.',
      });
    } catch (err) {
      setFeedback({
        tone: 'error',
        text: err instanceof Error ? err.message : 'Invalid config JSON',
      });
    }
  };

  const injectUnknownSection = () => {
    try {
      const parsed = JSON.parse(jsonText);
      const sections = Array.isArray(parsed.sections) ? parsed.sections : [];
      const updated = {
        ...parsed,
        sections: [
          {
            id: `sec_unknown_${Date.now()}`,
            type: 'future_ai_triage_widget_v9',
            background: {kind: 'color', value: theme.colors.surface},
            title: 'Unsupported future widget',
            items: [{hello: 'world'}],
          },
          ...sections,
        ],
      };
      setJsonText(JSON.stringify(updated, null, 2));
      setFeedback({
        tone: 'success',
        text: 'Injected unknown section type "future_ai_triage_widget_v9". Tap Apply to verify safe skip.',
      });
    } catch {
      setFeedback({
        tone: 'error',
        text: 'Current JSON is invalid; reset to Normal, Diwali, or Pongal first.',
      });
    }
  };

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: Math.max(insets.top, theme.spacing.sm),
            paddingBottom: theme.spacing.sm,
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.border,
          },
        ]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onGoBack}
          style={[
            styles.backBtn,
            {
              minWidth: theme.accessibility.minTouchTarget,
              minHeight: theme.accessibility.minTouchTarget,
            },
          ]}>
          <AppIcon
            name="chevron-left"
            color={theme.colors.textPrimary}
            size={24}
          />
        </Pressable>
        <Text
          style={[
            theme.typography.subtitle,
            {color: theme.colors.textPrimary, fontWeight: '800', flex: 1},
          ]}>
          Live Config Admin Editor
        </Text>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.sm,
          paddingBottom: theme.spacing.xxl,
        }}>
        <View style={[styles.quickRow, {gap: theme.spacing.xs}]}>
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setJsonText(JSON.stringify(NORMAL_DAY_CONFIG, null, 2));
              setFeedback(null);
            }}
            style={[
              styles.smallBtn,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.sm,
                minHeight: theme.accessibility.minTouchTarget,
                paddingHorizontal: theme.spacing.sm,
              },
            ]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.textPrimary, fontWeight: '700'},
              ]}>
              Load Normal
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setJsonText(JSON.stringify(FESTIVAL_DIWALI_CONFIG, null, 2));
              setFeedback(null);
            }}
            style={[
              styles.smallBtn,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.sm,
                minHeight: theme.accessibility.minTouchTarget,
                paddingHorizontal: theme.spacing.sm,
              },
            ]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.textPrimary, fontWeight: '700'},
              ]}>
              Load Diwali
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setJsonText(JSON.stringify(FESTIVAL_PONGAL_CONFIG, null, 2));
              setFeedback(null);
            }}
            style={[
              styles.smallBtn,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.sm,
                minHeight: theme.accessibility.minTouchTarget,
                paddingHorizontal: theme.spacing.sm,
              },
            ]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.textPrimary, fontWeight: '700'},
              ]}>
              Load Pongal
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={injectUnknownSection}
            style={[
              styles.smallBtn,
              {
                backgroundColor: theme.colors.accentSoft,
                borderColor: theme.colors.accent,
                borderRadius: theme.radii.sm,
                minHeight: theme.accessibility.minTouchTarget,
                paddingHorizontal: theme.spacing.sm,
              },
            ]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.accent, fontWeight: '700'},
              ]}>
              + Unknown Section
            </Text>
          </Pressable>
        </View>

        {feedback ? (
          <View
            style={[
              styles.feedbackBox,
              {
                backgroundColor:
                  feedback.tone === 'success'
                    ? theme.colors.successSoft
                    : theme.colors.errorSoft,
                borderColor:
                  feedback.tone === 'success'
                    ? theme.colors.success
                    : theme.colors.error,
                borderRadius: theme.radii.md,
                padding: theme.spacing.sm,
              },
            ]}>
            <Text
              style={[
                theme.typography.bodySmall,
                {color: theme.colors.textPrimary, fontWeight: '600'},
              ]}>
              {feedback.text}
            </Text>
          </View>
        ) : null}

        <TextInput
          multiline
          value={jsonText}
          onChangeText={setJsonText}
          autoCapitalize="none"
          autoCorrect={false}
          textAlignVertical="top"
          style={[
            styles.editor,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              color: theme.colors.textPrimary,
              borderRadius: theme.radii.md,
              padding: theme.spacing.sm,
            },
          ]}
        />

        <Pressable
          accessibilityRole="button"
          onPress={handleApply}
          style={({pressed}) => [
            styles.applyBtn,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.radii.md,
              minHeight: 50,
              opacity: pressed ? 0.9 : 1,
            },
          ]}>
          <Text
            style={[
              theme.typography.body,
              {color: theme.colors.onPrimary, fontWeight: '800'},
            ]}>
            Apply Live Config
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    gap: 6,
  },
  backBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  smallBtn: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedbackBox: {
    borderWidth: 1,
  },
  editor: {
    minHeight: 340,
    borderWidth: 1,
    fontFamily: 'Courier',
    fontSize: 12,
  },
  applyBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});


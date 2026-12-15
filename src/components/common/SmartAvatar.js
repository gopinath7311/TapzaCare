import React, {useEffect, useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {resolveImageSource} from '../../assets/images';
import {useTheme} from '../../theme/ThemeContext';

function getInitials(name) {
  const cleaned = name.replace(/^Dr\.\s*/i, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return 'TC';
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function SmartAvatar({name, uri, imageKey, size = 52}) {
  const theme = useTheme();
  const [failed, setFailed] = useState(false);
  const initials = getInitials(name);
  const source = resolveImageSource(imageKey, uri);

  useEffect(() => {
    setFailed(false);
  }, [imageKey, uri]);

  return (
    <View
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: theme.colors.primarySoft,
          borderColor: theme.colors.border,
        },
      ]}>
      <Text
        style={[
          styles.initials,
          {
            color: theme.colors.primary,
            fontSize: Math.max(14, Math.round(size * 0.34)),
          },
        ]}>
        {initials}
      </Text>
      {source && !failed ? (
        <Image
          source={source}
          resizeMode="cover"
          style={[
            styles.image,
            {width: size, height: size, borderRadius: size / 2},
          ]}
          onError={() => setFailed(true)}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    overflow: 'hidden',
  },
  image: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  initials: {
    fontWeight: '700',
  },
});


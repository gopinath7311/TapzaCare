import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  BriefcaseMedical,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  FlaskConical,
  Heart,
  HeartPulse,
  Home,
  MapPin,
  Moon,
  Pill,
  RefreshCw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stethoscope,
  Sun,
  Sunset,
  Syringe,
  Ticket,
  User,
  Users,
  Video,
  WifiOff,
  Zap,
} from 'lucide-react-native';

export function AppIcon({name, color, size = 22, strokeWidth = 2}) {
  switch (name) {
    case 'home':
      return <Home color={color} size={size} strokeWidth={strokeWidth} />;
    case 'calendar':
      return <Calendar color={color} size={size} strokeWidth={strokeWidth} />;
    case 'pill':
      return <Pill color={color} size={size} strokeWidth={strokeWidth} />;
    case 'user':
      return <User color={color} size={size} strokeWidth={strokeWidth} />;
    case 'sparkles':
      return <Sparkles color={color} size={size} strokeWidth={strokeWidth} />;
    case 'stethoscope':
      return (
        <Stethoscope color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'flask':
      return (
        <FlaskConical color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'syringe':
      return <Syringe color={color} size={size} strokeWidth={strokeWidth} />;
    case 'heart':
      return <Heart color={color} size={size} strokeWidth={strokeWidth} />;
    case 'heart-pulse':
      return <HeartPulse color={color} size={size} strokeWidth={strokeWidth} />;
    case 'file-text':
      return <FileText color={color} size={size} strokeWidth={strokeWidth} />;
    case 'bell':
      return <Bell color={color} size={size} strokeWidth={strokeWidth} />;
    case 'users':
      return <Users color={color} size={size} strokeWidth={strokeWidth} />;
    case 'check':
      return <Check color={color} size={size} strokeWidth={2.4} />;
    case 'clock':
      return <Clock color={color} size={size} strokeWidth={strokeWidth} />;
    case 'chevron-right':
      return (
        <ChevronRight color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'chevron-left':
      return (
        <ChevronLeft color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'chevron-down':
      return (
        <ChevronDown color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'arrow-right':
      return <ArrowRight color={color} size={size} strokeWidth={strokeWidth} />;
    case 'alert':
      return (
        <AlertCircle color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'wifi-off':
      return <WifiOff color={color} size={size} strokeWidth={strokeWidth} />;
    case 'sliders':
      return (
        <SlidersHorizontal
          color={color}
          size={size}
          strokeWidth={strokeWidth}
        />
      );
    case 'sun':
      return <Sun color={color} size={size} strokeWidth={strokeWidth} />;
    case 'sunset':
      return <Sunset color={color} size={size} strokeWidth={strokeWidth} />;
    case 'moon':
      return <Moon color={color} size={size} strokeWidth={strokeWidth} />;
    case 'map-pin':
      return <MapPin color={color} size={size} strokeWidth={strokeWidth} />;
    case 'refresh':
      return <RefreshCw color={color} size={size} strokeWidth={strokeWidth} />;
    case 'shield':
      return (
        <ShieldCheck color={color} size={size} strokeWidth={strokeWidth} />
      );
    case 'briefcase-medical':
      return (
        <BriefcaseMedical
          color={color}
          size={size}
          strokeWidth={strokeWidth}
        />
      );
    case 'zap':
      return <Zap color={color} size={size} strokeWidth={strokeWidth} />;
    case 'video':
      return <Video color={color} size={size} strokeWidth={strokeWidth} />;
    case 'ticket':
      return <Ticket color={color} size={size} strokeWidth={strokeWidth} />;
    default:
      return (
        <Stethoscope color={color} size={size} strokeWidth={strokeWidth} />
      );
  }
}

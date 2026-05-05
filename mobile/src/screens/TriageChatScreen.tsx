import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { CaretLeft, Microphone, PaperPlaneRight } from 'phosphor-react-native';
import { colors, getElderlyTheme, dimensions, spacing, typography } from '../theme/tokens';
import { useUserStore } from '../store/userStore';
import { EmergencyHeader } from '../components/EmergencyHeader';
import { HospitalMapCard, Facility } from '../components/HospitalMapCard';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  isTyping?: boolean;
}

export const TriageChatScreen = () => {
  const { isElderlyMode } = useUserStore();
  const theme = isElderlyMode ? getElderlyTheme() : require('../theme/tokens'); // Fallback logic for simplicity
  
  // Use scaled tokens based on age mode
  const textSize = isElderlyMode ? theme?.scale?.bodyLg ?? 18 : theme?.scale?.bodyMd ?? 16;
  const titleSize = isElderlyMode ? theme?.scale?.xl ?? 28 : theme?.scale?.lg ?? 24;
  const disclaimerSize = isElderlyMode ? theme?.scale?.disclaimer ?? 12 : 12;

  const [messages, setMessages] = useState<Message[]>([
    { id: 'msg_0', text: "I'm here with you. Tell me what's wrong.", sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isEmergency, setIsEmergency] = useState(false);
  const [facilities, setFacilities] = useState<Facility[]>([]);
  const scrollViewRef = useRef<ScrollView>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Pulse animation for microphone
  useEffect(() => {
    if (isRecording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, { toValue: 1.2, duration: 800, useNativeDriver: true }),
          Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true })
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isRecording]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userQuery = inputText.trim();
    setInputText('');
    
    // Add user message
    const userMsgId = Date.now().toString();
    setMessages(prev => [...prev, { id: userMsgId, text: userQuery, sender: 'user' }]);

    // Add placeholder AI message
    const aiMsgId = (Date.now() + 1).toString();
    setMessages(prev => [...prev, { id: aiMsgId, text: '', sender: 'ai', isTyping: true }]);

    try {
      // NOTE: Replace with your local machine IP if testing on a device
      const response = await fetch('http://172.20.10.8:8000/api/triage/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream',
        },
        body: JSON.stringify({ 
          query: userQuery,
          lat: 40.7128, // Mock GPS coords (e.g. New York)
          lng: -74.0060
        })
      });

      const text = await response.text();
      const lines = text.split('\n\n');
      
      let finalAiText = '';
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const payload = JSON.parse(line.substring(6));
          if (payload.type === 'metadata') {
            if (payload.is_emergency) {
              setIsEmergency(true);
            }
            if (payload.facilities && payload.facilities.length > 0) {
              setFacilities(payload.facilities);
            }
          } else if (payload.type === 'chunk') {
            finalAiText += payload.text;
            // Update UI incrementally (Simulated here since RN fetch awaits full response text)
            setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: finalAiText } : m));
          }
        }
      }

      setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, isTyping: false } : m));

    } catch (e) {
      console.error(e);
      setMessages(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: "Network error. Please try again.", isTyping: false } : m));
    }
  };

  const toggleRecording = () => {
    // Simulated voice-to-text
    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      // Simulate transcribed text after 2 seconds
      setTimeout(() => {
        setIsRecording(false);
        setInputText("I have crushing chest pain");
      }, 2000);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <EmergencyHeader 
        isVisible={isEmergency} 
        onDismiss={() => setIsEmergency(false)} 
      />

      <View style={styles.navBar}>
        <TouchableOpacity style={styles.backButton}>
          <CaretLeft size={24} color={colors.brand.primaryMedical} />
        </TouchableOpacity>
        <Text style={[styles.navTitle, { fontSize: titleSize }]}>AI Triage</Text>
      </View>

      {/* Facilities render right below the navbar and above the chat scroll */}
      {facilities.length > 0 && (
        <View style={styles.facilitiesWrapper}>
          <HospitalMapCard facility={facilities[0]} />
        </View>
      )}

      <ScrollView 
        ref={scrollViewRef}
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
      >
        {messages.map((msg) => (
          <View 
            key={msg?.id ?? Math.random().toString()} 
            style={[
              styles.messageBubble, 
              msg?.sender === 'user' ? styles.userBubble : styles.aiBubble
            ]}
          >
            <Text style={[styles.messageText, { fontSize: textSize, color: msg?.sender === 'user' ? colors?.text?.onMedical : colors?.text?.primary }]}>
              {msg?.text ?? '...'}
            </Text>
            
            {msg?.sender === 'ai' && !msg?.isTyping && (
              <View style={styles.disclaimerBox}>
                <Text style={[styles.disclaimerText, { fontSize: disclaimerSize }]}>
                  ⚠️ CareMate AI is not a licensed medical provider. This guidance does not constitute a diagnosis.
                </Text>
              </View>
            )}
            
            {msg?.isTyping && (
              <Text style={styles.typingIndicator}>● ● ●</Text>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput 
          style={[styles.textInput, { fontSize: textSize }]}
          placeholder="Tap microphone or type..."
          value={inputText}
          onChangeText={setInputText}
          multiline
        />
        
        {inputText.length > 0 ? (
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <PaperPlaneRight size={24} color={colors.text.onMedical} weight="fill" />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={toggleRecording}>
            <Animated.View style={[
              styles.micButton, 
              { transform: [{ scale: pulseAnim }] },
              isRecording && { backgroundColor: colors.brand.critical }
            ]}>
              <Microphone size={24} color={colors.text.onMedical} weight="fill" />
            </Animated.View>
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgrounds.base,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing[12], // Safe area
    paddingBottom: spacing[3],
    paddingHorizontal: spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: colors.border.default,
  },
  backButton: {
    padding: spacing[2],
    marginLeft: -spacing[2],
  },
  navTitle: {
    fontFamily: typography.family.primary,
    fontWeight: typography.weight.semibold,
    color: colors.text.primary,
    marginLeft: spacing[2],
  },
  facilitiesWrapper: {
    paddingHorizontal: spacing[4],
    paddingTop: spacing[4],
    backgroundColor: colors.backgrounds.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.default,
  },
  chatArea: {
    flex: 1,
    paddingHorizontal: spacing[4],
  },
  chatContent: {
    paddingVertical: spacing[4],
    gap: spacing[3],
  },
  messageBubble: {
    maxWidth: '85%',
    padding: spacing[4],
    borderRadius: dimensions.radiusLg,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.brand.primaryMedical,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.backgrounds.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontFamily: typography.family.primary,
  },
  disclaimerBox: {
    marginTop: spacing[3],
    paddingTop: spacing[2],
    borderTopWidth: 1,
    borderTopColor: colors.border.default,
  },
  disclaimerText: {
    fontFamily: typography.family.primary,
    color: colors.text.secondary,
  },
  typingIndicator: {
    color: colors.text.secondary,
    marginTop: spacing[2],
    letterSpacing: 2,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    borderTopWidth: 1,
    borderTopColor: colors.border.default,
    backgroundColor: colors.backgrounds.base,
    gap: spacing[3],
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.backgrounds.surface,
    borderWidth: 1,
    borderColor: colors.border.default,
    borderRadius: dimensions.radiusMd,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    maxHeight: 120,
    fontFamily: typography.family.primary,
  },
  micButton: {
    width: dimensions.touchTargetMin,
    height: dimensions.touchTargetMin,
    borderRadius: 24,
    backgroundColor: colors.brand.primaryMedical,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButton: {
    width: dimensions.touchTargetMin,
    height: dimensions.touchTargetMin,
    borderRadius: dimensions.radiusMd,
    backgroundColor: colors.brand.primaryMedical,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

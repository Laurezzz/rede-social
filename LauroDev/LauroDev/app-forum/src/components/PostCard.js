import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme/theme';

const ContentCard = ({
  post,
  onCardPress,
  onLikeAction,
  onSaveAction,
  onCommentAction,
  onEditAction,
  onRemoveAction,
  liked = false,
  saved = false,
  showInteractions = true,
  showAuthor = true,
  cardStyle,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const scaleAnimation = new Animated.Value(1);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnimation, {
        toValue: 0.97,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnimation, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleLike = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      await onLikeAction(post.id);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível registrar sua interação.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = async () => {
    if (isProcessing) return;
    setIsProcessing(true);
    try {
      await onSaveAction(post.id);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar o conteúdo.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleComment = () => {
    onCommentAction && onCommentAction(post.id);
  };

  const handleEdit = () => {
    onEditAction && onEditAction(post);
  };

  const handleRemove = () => {
    onRemoveAction && onRemoveAction(post.id);
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const hoursDiff = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (hoursDiff < 1) return 'Recente';
    if (hoursDiff < 24) return `${hoursDiff}h`;
    if (hoursDiff < 48) return '1 dia';
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnimation }] }}>
      <View style={[styles.card, cardStyle]}>
        {showAuthor && (
          <View style={styles.cardHeader}>
            <View style={styles.authorInfo}>
              {post.user?.profile_picture_url ? (
                <Image
                  source={{ uri: post.user.profile_picture_url }}
                  style={styles.authorImage}
                />
              ) : (
                <LinearGradient
                  colors={theme.colors.gradients.primary}
                  style={styles.authorImagePlaceholder}
                >
                  <Ionicons name="person" size={22} color={theme.colors.text.inverse} />
                </LinearGradient>
              )}
              <View style={styles.authorDetails}>
                <Text style={styles.authorName}>{post.user?.username || 'Usuário'}</Text>
                <Text style={styles.postTime}>
                  {formatTime(post.created_at)}
                </Text>
              </View>
            </View>
            
            {(onEditAction || onRemoveAction) && (
              <View style={styles.headerActions}>
                {onEditAction && (
                  <TouchableOpacity onPress={handleEdit} style={styles.headerButton}>
                    <Ionicons name="pencil" size={20} color={theme.colors.text.secondary} />
                  </TouchableOpacity>
                )}
                {onRemoveAction && (
                  <TouchableOpacity onPress={handleRemove} style={styles.headerButton}>
                    <Ionicons name="close" size={20} color={theme.colors.error} />
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}

        <TouchableOpacity 
          style={styles.contentArea}
          onPress={() => {
            animatePress();
            onCardPress && onCardPress();
          }}
          activeOpacity={0.92}
        >
          <View style={styles.postContent}>
            <Text style={styles.postTitle}>{post.title}</Text>
            <Text style={styles.postBody}>{post.content}</Text>
            
            {post.image_url && (
              <View style={styles.mediaContainer}>
                <Image
                  source={{ uri: post.image_url }}
                  style={styles.postMedia}
                  resizeMode="cover"
                />
              </View>
            )}
          </View>
        </TouchableOpacity>

        {showInteractions && (
          <View style={styles.cardFooter}>
            <View style={styles.interactionBar}>
              <TouchableOpacity 
                style={[styles.interactionButton, liked && styles.interactionButtonActive]} 
                onPress={handleLike}
                disabled={isProcessing}
                activeOpacity={0.8}
              >
                <View style={[
                  styles.interactionIcon,
                  liked && styles.interactionIconActive
                ]}>
                  <Ionicons 
                    name={liked ? "heart" : "heart-outline"} 
                    size={22} 
                    color={liked ? theme.colors.error : theme.colors.text.secondary} 
                  />
                </View>
                <Text style={[styles.interactionCount, liked && styles.interactionCountActive]}>
                  {post.likes_count || 0}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.interactionButton} 
                onPress={handleComment}
                activeOpacity={0.8}
              >
                <View style={styles.interactionIcon}>
                  <Ionicons name="chatbubble-ellipses" size={22} color={theme.colors.text.secondary} />
                </View>
                <Text style={styles.interactionCount}>{post.comments_count || 0}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.interactionButton, saved && styles.interactionButtonActive]} 
                onPress={handleSave}
                disabled={isProcessing}
                activeOpacity={0.8}
              >
                <View style={[
                  styles.interactionIcon,
                  saved && styles.interactionIconActive
                ]}>
                  <Ionicons 
                    name={saved ? "bookmark" : "bookmark-outline"} 
                    size={22} 
                    color={saved ? theme.colors.accent : theme.colors.text.secondary} 
                  />
                </View>
                <Text style={[styles.interactionCount, saved && styles.interactionCountActive]}>
                  {post.favorites_count || 0}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.strong,
    marginBottom: theme.spacing.large,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.large,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderLight,
  },
  
  authorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  
  authorImage: {
    width: 50,
    height: 50,
    borderRadius: theme.borderRadius.circular,
    marginRight: theme.spacing.base,
  },
  
  authorImagePlaceholder: {
    width: 50,
    height: 50,
    borderRadius: theme.borderRadius.circular,
    marginRight: theme.spacing.base,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  authorDetails: {
    flex: 1,
  },
  
  authorName: {
    ...theme.typography.heading6,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.tiny,
  },
  
  postTime: {
    ...theme.typography.footnote,
    color: theme.colors.text.tertiary,
  },
  
  headerActions: {
    flexDirection: 'row',
  },
  
  headerButton: {
    padding: theme.spacing.small,
    marginLeft: theme.spacing.small,
    borderRadius: theme.borderRadius.moderate,
    backgroundColor: theme.colors.surfaceVariant,
  },
  
  contentArea: {
    flex: 1,
  },
  
  postContent: {
    padding: theme.spacing.large,
  },
  
  postTitle: {
    ...theme.typography.heading4,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.base,
  },
  
  postBody: {
    ...theme.typography.paragraph,
    color: theme.colors.text.primary,
    lineHeight: 24,
    marginBottom: theme.spacing.large,
  },
  
  mediaContainer: {
    borderRadius: theme.borderRadius.pronounced,
    overflow: 'hidden',
    ...theme.shadows.light,
  },
  
  postMedia: {
    width: '100%',
    height: 220,
  },
  
  cardFooter: {
    padding: theme.spacing.large,
    borderTopWidth: 1,
    borderTopColor: theme.colors.borderLight,
    backgroundColor: theme.colors.surfaceVariant,
  },
  
  interactionBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  
  interactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.base,
    borderRadius: theme.borderRadius.pronounced,
    backgroundColor: theme.colors.surface,
    ...theme.shadows.light,
    minHeight: 46,
  },
  
  interactionButtonActive: {
    backgroundColor: theme.colors.primaryLight,
  },
  
  interactionIcon: {
    marginRight: theme.spacing.tiny,
    padding: theme.spacing.tiny,
    borderRadius: theme.borderRadius.subtle,
  },
  
  interactionIconActive: {
    backgroundColor: theme.colors.text.inverse,
  },
  
  interactionCount: {
    ...theme.typography.paragraphSmall,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
  
  interactionCountActive: {
    color: theme.colors.text.inverse,
  },
});

export default ContentCard;
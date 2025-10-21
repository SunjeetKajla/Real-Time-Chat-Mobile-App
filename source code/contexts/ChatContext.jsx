import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import SocketService from '../lib/socket';
import { useAuth } from './AuthContext';

const ChatContext = createContext({});

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState({});
  const [typingUsers, setTypingUsers] = useState({});
  const [onlineUsers, setOnlineUsers] = useState(new Set());

  useEffect(() => {
    if (user) {
      SocketService.connect(user.id);
      loadConversations();
      
      SocketService.onMessage((message) => {
        setMessages(prev => ({
          ...prev,
          [message.conversation_id]: [
            ...(prev[message.conversation_id] || []),
            message
          ]
        }));
      });

      SocketService.onTyping(({ userId, conversationId, isTyping }) => {
        setTypingUsers(prev => ({
          ...prev,
          [conversationId]: isTyping 
            ? [...(prev[conversationId] || []), userId]
            : (prev[conversationId] || []).filter(id => id !== userId)
        }));
      });

      SocketService.onUserPresence(({ userId, isOnline }) => {
        setOnlineUsers(prev => {
          const newSet = new Set(prev);
          if (isOnline) {
            newSet.add(userId);
          } else {
            newSet.delete(userId);
          }
          return newSet;
        });
      });
    }

    return () => {
      SocketService.disconnect();
    };
  }, [user]);

  const loadConversations = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('conversation_participants')
      .select(`
        conversation:conversations!inner(
          *,
          participants:conversation_participants(
            user:profiles(*)
          ),
          last_message:messages(*)
        )
      `)
      .eq('user_id', user.id)
      .order('conversation.updated_at', { ascending: false });

    if (!error) {
      const conversations = data?.map(item => item.conversation) || [];
      setConversations(conversations);
    }
  };

  const loadMessages = async (conversationId, page = 0) => {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        sender:profiles(*)
      `)
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: false })
      .range(page * 50, (page + 1) * 50 - 1);

    if (!error) {
      setMessages(prev => ({
        ...prev,
        [conversationId]: page === 0 ? data.reverse() : [...data.reverse(), ...(prev[conversationId] || [])]
      }));
    }
  };

  const sendMessage = async (conversationId, content, type = 'text', mediaUrl = null) => {
    const message = {
      conversation_id: conversationId,
      sender_id: user.id,
      content,
      type,
      media_url: mediaUrl,
      created_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from('messages')
      .insert([message])
      .select()
      .single();

    if (!error) {
      SocketService.sendMessage(data);
      
      // Update conversation last_message
      await supabase
        .from('conversations')
        .update({ 
          last_message_id: data.id,
          updated_at: new Date().toISOString()
        })
        .eq('id', conversationId);
    }

    return { data, error };
  };

  const createConversation = async (participantIds, isGroup = false, name = null) => {
    const { data: conversation, error } = await supabase
      .from('conversations')
      .insert([{
        is_group: isGroup,
        name: name,
        created_by: user.id,
      }])
      .select()
      .single();

    if (!error) {
      // Add participants
      const participants = [user.id, ...participantIds].map(userId => ({
        conversation_id: conversation.id,
        user_id: userId,
      }));

      await supabase
        .from('conversation_participants')
        .insert(participants);

      loadConversations();
    }

    return { data: conversation, error };
  };

  const uploadMedia = async (uri, type) => {
    const fileExt = uri.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${type}/${user.id}/${fileName}`;

    const { data, error } = await supabase.storage
      .from('chat-media')
      .upload(filePath, {
        uri,
        type: `${type}/${fileExt}`,
        name: fileName,
      });

    if (!error) {
      const { data: { publicUrl } } = supabase.storage
        .from('chat-media')
        .getPublicUrl(filePath);
      
      return { url: publicUrl, error: null };
    }

    return { url: null, error };
  };

  const value = {
    conversations,
    messages,
    typingUsers,
    onlineUsers,
    loadConversations,
    loadMessages,
    sendMessage,
    createConversation,
    uploadMedia,
  };

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  );
};
const { createClient } = require('@supabase/supabase-js')
require('dotenv').config()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseAnonKey || !supabaseServiceRoleKey) {
  console.warn('⚠️  Supabase配置缺失，使用内存存储模式')
  module.exports = {
    memoryMode: true,
    saveEmotionRecord: async () => ({ success: true }),
    getEmotionRecords: async () => ({ success: true, data: [] }),
    saveUserMemory: async () => ({ success: true }),
    getUserMemory: async () => ({ success: true, data: {} }),
    saveConversation: async () => ({ success: true }),
    getConversations: async () => ({ success: true, data: [] })
  }
} else {
  const supabase = createClient(supabaseUrl, supabaseServiceRoleKey)

  module.exports = {
    memoryMode: false,

    // 保存情绪记录
    async saveEmotionRecord(userId, emotionData) {
      try {
        const { data, error } = await supabase
          .from('emotion_records')
          .insert([
            {
              user_id: userId,
              emotion_type: emotionData.emotion,
              emotion_intensity: emotionData.intensity,
              emotion_reason: emotionData.reason,
              action_suggestion: emotionData.actionSuggestion,
              timestamp: new Date().toISOString()
            }
          ])
          .select()
          .single()

        if (error) throw error
        return { success: true, data }
      } catch (error) {
        console.error('保存情绪记录失败:', error)
        return { success: false, error: error.message }
      }
    },

    // 获取情绪记录（最近7天）
    async getEmotionRecords(userId, days = 7) {
      try {
        const startDate = new Date()
        startDate.setDate(startDate.getDate() - days)

        const { data, error } = await supabase
          .from('emotion_records')
          .select('*')
          .eq('user_id', userId)
          .gte('timestamp', startDate.toISOString())
          .order('timestamp', { ascending: true })

        if (error) throw error
        return { success: true, data }
      } catch (error) {
        console.error('获取情绪记录失败:', error)
        return { success: false, error: error.message }
      }
    },

    // 保存用户记忆
    async saveUserMemory(userId, memoryData) {
      try {
        const { data, error } = await supabase
          .from('user_memories')
          .upsert({
            user_id: userId,
            events: memoryData.events,
            emotions: memoryData.emotions,
            preferences: memoryData.preferences,
            last_checkin: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }, {
            onConflict: 'user_id'
          })
          .select()
          .single()

        if (error) throw error
        return { success: true, data }
      } catch (error) {
        console.error('保存用户记忆失败:', error)
        return { success: false, error: error.message }
      }
    },

    // 获取用户记忆
    async getUserMemory(userId) {
      try {
        const { data, error } = await supabase
          .from('user_memories')
          .select('*')
          .eq('user_id', userId)
          .single()

        if (error && error.code === 'PGRST116') {
          // 未找到记录，返回空数据
          return { success: true, data: null }
        }
        if (error) throw error

        return { success: true, data }
      } catch (error) {
        console.error('获取用户记忆失败:', error)
        return { success: false, error: error.message }
      }
    },

    // 保存对话记录
    async saveConversation(userId, conversationData) {
      try {
        const { data, error } = await supabase
          .from('conversations')
          .insert([
            {
              user_id: userId,
              messages: conversationData.messages,
              emotion_type: conversationData.emotionType,
              intensity: conversationData.intensity,
              timestamp: new Date().toISOString()
            }
          ])
          .select()
          .single()

        if (error) throw error
        return { success: true, data }
      } catch (error) {
        console.error('保存对话记录失败:', error)
        return { success: false, error: error.message }
      }
    },

    // 获取对话记录
    async getConversations(userId, limit = 10) {
      try {
        const { data, error } = await supabase
          .from('conversations')
          .select('*')
          .eq('user_id', userId)
          .order('timestamp', { ascending: false })
          .limit(limit)

        if (error) throw error
        return { success: true, data }
      } catch (error) {
        console.error('获取对话记录失败:', error)
        return { success: false, error: error.message }
      }
    }
  }
}
const express = require('express')
const router = express.Router()
const aiService = require('../services/aiService')
const supabase = require('../config/supabase')

// 临时用户ID（实际应该从认证系统中获取）
const TEMP_USER_ID = 'temp_user_001'

// 对话历史存储（临时）
let conversationHistory = []

/**
 * 启动签到对话
 */
router.post('/start', async (req, res) => {
  try {
    // 清空对话历史
    conversationHistory = []

    // 根据当前时间生成问候语
    const hour = new Date().getHours()
    let greeting = ''
    if (hour < 12) {
      greeting = '早上好！开始今天的签到吧'
    } else if (hour < 18) {
      greeting = '下午好！今天感觉怎么样？'
    } else {
      greeting = '晚上好！今天过得好吗？'
    }

    // 如果有记忆，加入个性化问候
    if (userMemory.lastCheckin) {
      const daysSinceLastCheckin = Math.floor(
        (new Date() - new Date(userMemory.lastCheckin)) / (1000 * 60 * 60 * 24)
      )
      if (daysSinceLastCheckin > 1) {
        greeting = `欢迎回来！你已经${daysSinceLastCheckin}天没有签到了，我有点想你了`
      }
    }

    conversationHistory.push({
      role: 'assistant',
      content: greeting
    })

    res.json({
      success: true,
      message: greeting,
      step: 'emotion_selection'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '启动对话失败'
    })
  }
})

/**
 * 处理情绪选择
 */
router.post('/emotion', async (req, res) => {
  try {
    const { emotion, intensity } = req.body

    // 保存到记忆
    userMemory.lastCheckin = new Date().toISOString()
    userMemory.emotions.push({
      type: emotion,
      intensity: intensity,
      timestamp: new Date().toISOString()
    })

    // 生成回应
    const messages = [
      ...conversationHistory,
      { role: 'user', content: `我感觉${emotion}，强度${intensity}/5` }
    ]

    const aiResponse = await aiService.generateResponse(messages)

    conversationHistory.push(
      { role: 'user', content: `我感觉${emotion}，强度${intensity}/5` },
      { role: 'assistant', content: aiResponse }
    )

    res.json({
      success: true,
      message: aiResponse,
      step: 'intensity_confirmation'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '处理情绪选择失败'
    })
  }
})

/**
 * 处理情绪原因
 */
router.post('/reason', async (req, res) => {
  try {
    const { reason } = req.body

    // 提取关键信息用于记忆
    const keyInfo = await aiService.extractKeyInfo([
      ...conversationHistory,
      { role: 'user', content: reason }
    ])

    // 更新记忆
    userMemory.events = [...userMemory.events, ...keyInfo.events]
    userMemory.preferences = [...userMemory.preferences, ...keyInfo.preferences]

    // 生成回应
    const messages = [
      ...conversationHistory,
      { role: 'user', content: `原因是：${reason}` }
    ]

    const aiResponse = await aiService.generateResponse(messages)

    conversationHistory.push(
      { role: 'user', content: `原因是：${reason}` },
      { role: 'assistant', content: aiResponse }
    )

    res.json({
      success: true,
      message: aiResponse,
      step: 'action_suggestion'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '处理原因失败'
    })
  }
})

/**
 * 生成微行动建议
 */
router.post('/action-suggestion', async (req, res) => {
  try {
    const { emotion, intensity, reason } = req.body

    // 生成微行动建议
    const actionSuggestion = await aiService.generateActionSuggestion(
      emotion,
      intensity,
      reason
    )

    // 生成结束语
    const endMessage = '记住，你是可以掌控情绪的主人。情绪是暂时的，但你是永恒的。'

    conversationHistory.push(
      { role: 'assistant', content: actionSuggestion },
      { role: 'assistant', content: endMessage }
    )

    res.json({
      success: true,
      actionSuggestion: actionSuggestion,
      message: endMessage,
      step: 'completion'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '生成微行动建议失败'
    })
  }
})

/**
 * 获取用户记忆（用于测试）
 */
router.get('/memory', (req, res) => {
  res.json({
    success: true,
    memory: userMemory
  })
})

/**
 * 获取对话历史（用于测试）
 */
router.get('/history', (req, res) => {
  res.json({
    success: true,
    history: conversationHistory
  })
})

module.exports = router
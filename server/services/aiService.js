const axios = require('axios')
require('dotenv').config()

class AIService {
  constructor() {
    this.apiKey = process.env.KIMI_API_KEY
    this.apiUrl = 'https://api.longcat.ai/v1/chat/completions'
    this.model = 'LongCat-Flash-Thinking-2601'
  }

  /**
   * 发送消息到AI API
   * @param {Array} messages - 对话历史
   * @returns {Promise<string>} AI回复
   */
  async generateResponse(messages) {
    try {
      // 构建系统提示词
      const systemPrompt = `你是一个AI疗愈助手，专门帮助大学生管理焦虑情绪。你的特点是：
      1. 温暖而专业，像知心朋友
      2. 回应要简洁，每次不超过3句话
      3. 专注于帮助用户缓解焦虑和空虚感
      4. 提供实用的微行动建议
      5. 记住用户的重要信息，在后续对话中体现记忆
      6. 语气要温和，避免说教
      7. 使用中文回复`

      const formattedMessages = [
        { role: 'system', content: systemPrompt },
        ...messages
      ]

      const response = await axios.post(this.apiUrl, {
        model: this.model,
        messages: formattedMessages,
        temperature: 0.7,
        max_tokens: 200
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      })

      return response.data.choices[0].message.content
    } catch (error) {
      console.error('AI API调用失败:', error)
      // 如果API调用失败，返回一个友好的默认回复
      return '我理解你现在的感受。能多告诉我一些吗？我会认真倾听的。'
    }
  }

  /**
   * 生成微行动建议
   * @param {string} emotion - 情绪类型
   * @param {number} intensity - 情绪强度
   * @param {string} reason - 情绪原因
   * @returns {Promise<string>} 微行动建议
   */
  async generateActionSuggestion(emotion, intensity, reason) {
    try {
      const prompt = `用户当前情绪是${emotion}，强度${intensity}/5，原因是${reason}。
      请给出一个简单实用的微行动建议，要求：
      1. 30分钟内可以完成
      2. 不需要特殊工具或环境
      3. 具体可执行
      4. 适合大学生
      5. 字数控制在20-30个字`

      const response = await axios.post(this.apiUrl, {
        model: this.model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.6,
        max_tokens: 100
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      })

      return response.data.choices[0].message.content
    } catch (error) {
      console.error('AI微行动建议生成失败:', error)
      // 根据情绪类型返回默认建议
      const defaultSuggestions = {
        anxiety: '深呼吸3次，每次4秒吸气，4秒屏息，4秒呼气',
        emptiness: '给朋友发条消息，分享一件开心的事',
        low: '听一首喜欢的歌，跟着哼唱',
        calm: '记录下此刻的平静感受',
        happy: '分享这份快乐给身边的人'
      }
      return defaultSuggestions[emotion] || '深呼吸几次，让自己慢慢平静下来'
    }
  }

  /**
   * 从对话中提取关键信息用于记忆
   * @param {Array} messages - 对话历史
   * @returns {Promise<Object>} 提取的关键信息
   */
  async extractKeyInfo(messages) {
    try {
      const prompt = `从以下对话中提取关键信息，包括：
      1. 用户提到的重要事件或人物
      2. 用户的情绪模式或偏好
      3. 用户的生活习惯或兴趣

      对话：${JSON.stringify(messages)}

      请以JSON格式返回，包含events, emotions, preferences三个字段`

      const response = await axios.post(this.apiUrl, {
        model: this.model,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 150
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      })

      // 清理返回的JSON字符串
      let content = response.data.choices[0].message.content
      content = content.replace(/```json/g, '').replace(/```/g, '').trim()

      try {
        return JSON.parse(content)
      } catch (e) {
        return { events: [], emotions: [], preferences: [] }
      }
    } catch (error) {
      console.error('AI信息提取失败:', error)
      return { events: [], emotions: [], preferences: [] }
    }
  }
}

module.exports = new AIService()
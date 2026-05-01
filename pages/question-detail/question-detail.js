// 题目详情页
const questionBank = require('../../utils/questionBank.js');

Page({
  data: {
    question: null,
    showAnswer: false,
    collected: false
  },

  onLoad(options) {
    const id = options.id;
    this.loadQuestion(id);
    this.checkCollected(id);
  },

  loadQuestion(id) {
    const question = questionBank.getQuestionById(id);
    if (question) {
      this.setData({
        question: question
      });
    } else {
      wx.showToast({
        title: '题目不存在',
        icon: 'none'
      });
      wx.navigateBack();
    }
  },

  checkCollected(id) {
    const collected = wx.getStorageSync('collectedQuestions') || [];
    const isCollected = collected.includes(id);
    this.setData({
      collected: isCollected
    });
  },

  // 切换答案显示
  toggleAnswer() {
    this.setData({
      showAnswer: !this.data.showAnswer
    });
  },

  // 收藏/取消收藏
  toggleCollect() {
    const id = this.data.question.id;
    let collected = wx.getStorageSync('collectedQuestions') || [];

    if (this.data.collected) {
      collected = collected.filter(qid => qid !== id);
      wx.showToast({
        title: '已取消收藏',
        icon: 'none'
      });
    } else {
      collected.push(id);
      wx.showToast({
        title: '已收藏',
        icon: 'none'
      });
    }

    wx.setStorageSync('collectedQuestions', collected);
    this.setData({
      collected: !this.data.collected
    });
  },

  // 复制答案
  copyAnswer() {
    wx.setClipboardData({
      data: this.data.question.answer,
      success: () => {
        wx.showToast({
          title: '已复制',
          icon: 'none'
        });
      }
    });
  }
})

// 首页逻辑
const questionBank = require('../../utils/questionBank.js');

Page({
  data: {
    learningPath: 'advanced',
    stats: {
      total: 0,
      beginner: 0,
      intermediate: 0,
      advanced: 0
    },
    recentQuestions: []
  },

  onLoad() {
    this.loadStats();
    this.loadRecentQuestions();
    this.loadLearningPath();
  },

  onShow() {
    // 每次显示时刷新数据
    this.loadStats();
    this.loadLearningPath();
  },

  // 加载统计数据
  loadStats() {
    const count = questionBank.getQuestionCount();
    this.setData({
      stats: count
    });
  },

  // 加载最近题目
  loadRecentQuestions() {
    const questions = questionBank.getQuestionsByLevel('advanced').slice(0, 3);
    this.setData({
      recentQuestions: questions
    });
  },

  // 加载学习路径
  loadLearningPath() {
    const path = wx.getStorageSync('learningPath') || 'advanced';
    this.setData({
      learningPath: path
    });
  },

  // 切换学习路径
  switchPath(e) {
    const path = e.currentTarget.dataset.path;
    this.setData({
      learningPath: path
    });
    wx.setStorageSync('learningPath', path);
    wx.showToast({
      title: `已切换至${path === 'advanced' ? '高级' : '中级'}路径`,
      icon: 'none'
    });
  },

  // 跳转到题库
  goToQuestionBank() {
    wx.switchTab({
      url: '/pages/question-bank/question-bank'
    });
  },

  // 跳转到笔试
  goToExam() {
    wx.switchTab({
      url: '/pages/exam/exam'
    });
  },

  // 跳转到面试
  goToInterview() {
    wx.switchTab({
      url: '/pages/interview/interview'
    });
  },

  // 跳转到知识更新
  goToUpdate() {
    wx.navigateTo({
      url: '/pages/update/update'
    });
  },

  // 跳转到题目详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/question-detail/question-detail?id=${id}`
    });
  }
})

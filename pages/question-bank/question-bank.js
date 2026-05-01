// 题库页面逻辑
const questionBank = require('../../utils/questionBank.js');

Page({
  data: {
    currentLevel: 'all',
    searchKeyword: '',
    questions: [],
    filteredQuestions: [],
    levelOptions: [
      { id: 'all', name: '全部' },
      { id: 'beginner', name: '初级' },
      { id: 'intermediate', name: '中级' },
      { id: 'advanced', name: '高级' }
    ]
  },

  onLoad() {
    this.loadQuestions();
  },

  onShow() {
    // 每次显示时刷新
    this.loadQuestions();
  },

  // 加载题目
  loadQuestions() {
    const questions = questionBank.getAllQuestions();
    this.setData({
      questions: questions,
      filteredQuestions: questions
    });
  },

  // 切换难度筛选
  switchLevel(e) {
    const level = e.currentTarget.dataset.level;
    this.setData({
      currentLevel: level
    });
    this.filterQuestions();
  },

  // 搜索
  onSearch(e) {
    this.setData({
      searchKeyword: e.detail.value
    });
    this.filterQuestions();
  },

  // 清除搜索
  clearSearch() {
    this.setData({
      searchKeyword: ''
    });
    this.filterQuestions();
  },

  // 筛选题目
  filterQuestions() {
    let result = this.data.questions;

    // 按难度筛选
    if (this.data.currentLevel !== 'all') {
      result = result.filter(q => q.level === this.data.currentLevel);
    }

    // 按关键词搜索
    if (this.data.searchKeyword) {
      const keyword = this.data.searchKeyword.toLowerCase();
      result = result.filter(q =>
        q.title.toLowerCase().includes(keyword) ||
        q.content.toLowerCase().includes(keyword) ||
        q.category.toLowerCase().includes(keyword)
      );
    }

    this.setData({
      filteredQuestions: result
    });
  },

  // 跳转详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/question-detail/question-detail?id=${id}`
    });
  }
})

App({
  onLaunch() {
    // 初始化本地存储
    this.initLocalData();
  },

  globalData: {
    userInfo: null,
    learningPath: 'advanced', // 'intermediate' | 'advanced'
    questionBank: [],
    examRecords: [],
    interviewRecords: [],
    settings: {
      offlineMode: true
    }
  },

  initLocalData() {
    // 检查是否有本地数据
    const questionBank = wx.getStorageSync('questionBank');
    if (!questionBank) {
      // 初始化题库
      wx.setStorageSync('questionBank', require('./data/questions.js').questions);
    }

    // 初始化学习路径
    const learningPath = wx.getStorageSync('learningPath');
    if (!learningPath) {
      wx.setStorageSync('learningPath', 'advanced');
    }

    // 初始化答题记录
    const examRecords = wx.getStorageSync('examRecords');
    if (!examRecords) {
      wx.setStorageSync('examRecords', []);
    }

    // 初始化面试记录
    const interviewRecords = wx.getStorageSync('interviewRecords');
    if (!interviewRecords) {
      wx.setStorageSync('interviewRecords', []);
    }
  }
})

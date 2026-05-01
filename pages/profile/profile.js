// 个人中心页面
Page({
  data: {
    // 学习进度
    stats: {
      totalQuestions: 0,
      answeredQuestions: 0,
      collectedQuestions: 0,
      examCount: 0,
      interviewCount: 0
    },

    // 答题记录
    examRecords: [],
    interviewRecords: [],

    // 收藏的题目
    collectedQuestions: []
  },

  onShow() {
    this.loadData();
  },

  // 加载数据
  loadData() {
    const examRecords = wx.getStorageSync('examRecords') || [];
    const interviewRecords = wx.getStorageSync('interviewRecords') || [];
    const collected = wx.getStorageSync('collectedQuestions') || [];
    const answered = wx.getStorageSync('answeredQuestions') || [];

    this.setData({
      examRecords: examRecords.slice(0, 5),
      interviewRecords: interviewRecords.slice(0, 5),
      collectedQuestions: collected,
      stats: {
        totalQuestions: 66,
        answeredQuestions: answered.length,
        collectedQuestions: collected.length,
        examCount: examRecords.length,
        interviewCount: interviewRecords.length
      },
      // 计算进度百分比
      progressPercent: answered.length > 0 ? Math.round(answered.length / 66 * 100) : 0,
      progressWidth: answered.length > 0 ? (answered.length / 66 * 100) : 0
    });
  },

  // 查看收藏
  goToCollected() {
    wx.showToast({
      title: '功能开发中',
      icon: 'none'
    });
  },

  // 学习路径设置
  setLearningPath() {
    wx.showActionSheet({
      itemList: ['中级工程师路径', '高级工程师路径'],
      success: (res) => {
        const path = res.tapIndex === 0 ? 'intermediate' : 'advanced';
        wx.setStorageSync('learningPath', path);
        wx.showToast({
          title: '设置成功',
          icon: 'success'
        });
      }
    });
  },

  // 清除所有数据
  clearAllData() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有学习数据吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          this.loadData();
          wx.showToast({
            title: '已清除',
            icon: 'success'
          });
        }
      }
    });
  }
})

// 知识更新页面
Page({
  data: {
    // 版本信息
    localVersion: 'v2.3.1',
    latestVersion: 'v2.3.2',
    lastUpdateTime: '2026-04-28',
    updateStatus: 'idle', // idle | checking | downloading | finished

    // 更新内容
    updateContent: [
      { type: 'question', name: '面试题目', count: 15, version: 'v2.3.2' },
      { type: 'article', name: '技术解析文档', count: 8, version: 'v2.3.1' },
      { type: 'exam', name: '模拟试卷', count: 3, version: 'v2.3.2' }
    ],

    // 下载进度
    downloadProgress: 0,

    // 网络状态
    isConnected: true
  },

  onLoad() {
    this.checkNetworkStatus();
  },

  // 检查网络状态
  checkNetworkStatus() {
    wx.getNetworkType({
      success: (res) => {
        this.setData({
          isConnected: res.networkType !== 'none'
        });
      }
    });
  },

  // 检查更新
  checkUpdate() {
    this.setData({
      updateStatus: 'checking'
    });

    // 模拟检查更新
    setTimeout(() => {
      wx.showToast({
        title: '已是最新版本',
        icon: 'none'
      });
      this.setData({
        updateStatus: 'idle'
      });
    }, 1500);
  },

  // 开始下载
  startDownload() {
    this.setData({
      updateStatus: 'downloading',
      downloadProgress: 0
    });

    // 模拟下载进度
    const timer = setInterval(() => {
      let progress = this.data.downloadProgress + Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        this.finishDownload();
      }
      this.setData({
        downloadProgress: Math.min(progress, 100),
        downloadProgressInt: Math.round(Math.min(progress, 100))
      });
    }, 300);
  },

  // 完成下载
  finishDownload() {
    this.setData({
      updateStatus: 'finished',
      downloadProgress: 100,
      localVersion: 'v2.3.2'
    });

    wx.showToast({
      title: '更新成功',
      icon: 'success'
    });

    // 更新本地数据
    this.updateLocalData();
  },

  // 更新本地数据
  updateLocalData() {
    // 模拟更新本地题库版本
    const now = new Date().toISOString().split('T')[0];
    wx.setStorageSync('lastUpdate', now);
    wx.setStorageSync('dataVersion', this.data.localVersion);
  },

  // 清除本地数据
  clearCache() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有本地数据吗？这将删除缓存的题目和答题记录。',
      success: (res) => {
        if (res.confirm) {
          wx.clearStorageSync();
          wx.showToast({
            title: '已清除',
            icon: 'success'
          });
          this.setData({
            localVersion: 'v1.0.0',
            lastUpdateTime: '-'
          });
        }
      }
    });
  }
})

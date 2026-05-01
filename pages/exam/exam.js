// 模拟笔试页面
const questionBank = require('../../utils/questionBank.js');

Page({
  data: {
    // 笔试配置
    config: {
      duration: 60, // 分钟
      questionCount: 10,
      level: 'advanced'
    },
    // 状态
    status: 'config', // config | examing | finished
    // 计时
    timeLeft: 60 * 60, // 秒
    timer: null,
    // 当前题目
    currentIndex: 0,
    // 当前输入框的答案（独立变量，避免 textarea 动态取值渲染问题）
    currentAnswer: '',
    // 答题记录
    answers: {},
    // 题目列表
    questions: [],
    // 结果
    score: 0,
    correctCount: 0,
    wrongCount: 0,
    // 答题配置
    levelOptions: ['beginner', 'intermediate', 'advanced'],
    durationOptions: [30, 45, 60, 90]
  },

  onLoad() {
    // 初始化
  },

  onUnload() {
    // 清理计时器
    if (this.data.timer) {
      clearInterval(this.data.timer);
    }
  },

  // 开始笔试
  startExam() {
    const questions = this.getRandomQuestions();
    this.setData({
      status: 'examing',
      questions: questions,
      currentIndex: 0,
      currentAnswer: '',
      answers: {},
      timeLeft: this.data.config.duration * 60
    });

    // 开始计时
    this.startTimer();
  },

  // 随机获取题目
  getRandomQuestions() {
    const level = this.data.config.level;
    let pool = questionBank.getQuestionsByLevel(level);

    // 如果题目不够，减少数量
    const count = Math.min(this.data.config.questionCount, pool.length);

    // 随机打乱并取前N个
    pool = pool.sort(() => Math.random() - 0.5).slice(0, count);
    return pool;
  },

  // 开始计时器
  startTimer() {
    const timer = setInterval(() => {
      let timeLeft = this.data.timeLeft - 1;
      if (timeLeft <= 0) {
        clearInterval(timer);
        this.finishExam();
        return;
      }
      this.setData({ timeLeft: timeLeft });
    }, 1000);

    this.setData({ timer: timer });
  },

  // 格式化时间
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  },

  // 输入答案
  selectAnswer(e) {
    const index = this.data.currentIndex;
    const value = e.detail.value;
    const answers = { ...this.data.answers };
    answers[index] = value;
    this.setData({
      currentAnswer: value,
      answers: answers
    });
  },

  // 切换题目（保存当前答案，加载目标答案）
  switchQuestion(newIndex) {
    // 保存当前答案
    const index = this.data.currentIndex;
    const answers = { ...this.data.answers };
    answers[index] = this.data.currentAnswer;
    // 加载目标答案
    this.setData({
      currentIndex: newIndex,
      currentAnswer: answers[newIndex] || '',
      answers: answers
    });
  },

  // 上一题
  prevQuestion() {
    if (this.data.currentIndex > 0) {
      this.switchQuestion(this.data.currentIndex - 1);
    }
  },

  // 下一题
  nextQuestion() {
    if (this.data.currentIndex < this.data.questions.length - 1) {
      this.switchQuestion(this.data.currentIndex + 1);
    }
  },

  // 提交笔试
  submitExam() {
    wx.showModal({
      title: '确认提交',
      content: `还有 ${this.data.questions.length - Object.keys(this.data.answers).length} 题未答，确定提交吗？`,
      success: (res) => {
        if (res.confirm) {
          this.finishExam();
        }
      }
    });
  },

  // 完成笔试
  finishExam() {
    // 停止计时器
    if (this.data.timer) {
      clearInterval(this.data.timer);
    }

    // 计算成绩（简化模拟：随机评分）
    const total = this.data.questions.length;
    const answered = Object.keys(this.data.answers).length;
    const correctRate = 0.6 + Math.random() * 0.4; // 60%-100%
    const correct = Math.round(answered * correctRate);

    this.setData({
      status: 'finished',
      correctCount: correct,
      wrongCount: answered - correct,
      score: Math.round(correct / total * 100)
    });

    // 保存记录
    this.saveRecord();
  },

  // 保存记录
  saveRecord() {
    const records = wx.getStorageSync('examRecords') || [];
    records.unshift({
      id: Date.now(),
      date: new Date().toLocaleString(),
      level: this.data.config.level,
      score: this.data.score,
      total: this.data.questions.length,
      correct: this.data.correctCount,
      wrong: this.data.wrongCount
    });
    // 只保留最近20条
    wx.setStorageSync('examRecords', records.slice(0, 20));
  },

  // 重新开始
  restartExam() {
    this.setData({
      status: 'config',
      questions: [],
      answers: {},
      currentAnswer: '',
      currentIndex: 0,
      score: 0
    });
  },

  // 设置难度
  setLevel(e) {
    this.setData({
      'config.level': e.currentTarget.dataset.level
    });
  },

  // 设置时长
  setDuration(e) {
    const duration = e.currentTarget.dataset.duration;
    this.setData({
      'config.duration': duration,
      'config.questionCount': Math.floor(duration / 6)
    });
  },

  // 返回首页（重置到配置页）
  goBackHome() {
    if (this.data.timer) {
      clearInterval(this.data.timer);
    }
    this.setData({
      status: 'config',
      questions: [],
      answers: {},
      currentAnswer: '',
      currentIndex: 0,
      score: 0,
      correctCount: 0,
      wrongCount: 0,
      evaluation: null
    });
  },

  // 答题中退出，回到配置页
  goBackConfig() {
    wx.showModal({
      title: '确认退出',
      content: '当前答题进度不会保存，确定退出吗？',
      confirmText: '退出',
      confirmColor: '#000000',
      cancelText: '继续答题',
      success: (res) => {
        if (res.confirm) {
          if (this.data.timer) {
            clearInterval(this.data.timer);
          }
          this.setData({
            status: 'config',
            questions: [],
            answers: {},
            currentAnswer: '',
            currentIndex: 0
          });
        }
      }
    });
  }
})

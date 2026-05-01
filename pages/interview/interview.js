// 模拟面试页面
const questionBank = require('../../utils/questionBank.js');

Page({
  data: {
    // 面试配置
    techStack: ['Java', 'Spring', 'MySQL', 'Redis'],
    selectedTech: ['Java', 'Spring'],
    rounds: ['一面·技术', '二面·项目', '三面·HR'],
    selectedRound: '一面·技术',
    interviewMode: 'text', // text | voice

    // 面试状态
    status: 'config', // config | interview | result

    // 当前题目
    currentQuestion: null,
    questionIndex: 0,
    questions: [],

    // 回答
    userAnswer: '',
    answers: [],

    // 评估结果
    evaluation: null,

    // 预设问题
    interviewQuestions: [
      { category: 'Java', questions: [
        '请介绍一下 JVM 的内存模型',
        'synchronized 和 ReentrantLock 的区别是什么？',
        'HashMap 的底层实现原理是什么？',
        '线程池的核心参数有哪些？'
      ]},
      { category: 'Spring', questions: [
        'Spring Bean 的生命周期是怎样的？',
        'Spring 是如何解决循环依赖的？',
        'MyBatis 是如何实现 SQL 预编译的？',
        'Spring Boot 的自动配置原理是什么？'
      ]},
      { category: 'MySQL', questions: [
        'MySQL 的索引失效场景有哪些？',
        ' explain 执行计划主要看哪些字段？',
        'InnoDB 和 MyISAM 的区别是什么？',
        '数据库事务的隔离级别有哪些？'
      ]},
      { category: 'Redis', questions: [
        'Redis 的持久化机制有哪些？',
        'Redis 缓存穿透、击穿、雪崩是什么？',
        'Redis 集群方案有哪些？',
        'Redis 和 Memcached 的区别？'
      ]}
    ]
  },

  onLoad() {
    // 初始化
  },

  // 切换技术栈
  toggleTech(e) {
    const tech = e.currentTarget.dataset.tech;
    let selected = this.data.selectedTech;

    if (selected.includes(tech)) {
      if (selected.length > 1) {
        selected = selected.filter(t => t !== tech);
      }
    } else {
      selected.push(tech);
    }

    this.setData({
      selectedTech: selected
    });
  },

  // 选择面试轮次
  selectRound(e) {
    this.setData({
      selectedRound: e.currentTarget.dataset.round
    });
  },

  // 选择面试模式
  selectMode(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({
      interviewMode: mode
    });
  },

  // 开始面试
  startInterview() {
    // 根据选择的技术栈生成面试题
    const questions = this.generateQuestions();

    this.setData({
      status: 'interview',
      questions: questions,
      currentQuestion: questions[0],
      questionIndex: 0,
      userAnswer: '',
      answers: []
    });
  },

  // 生成面试题
  generateQuestions() {
    const selected = this.data.selectedTech;
    const questions = [];

    selected.forEach(tech => {
      const techQuestions = this.data.interviewQuestions.find(q => q.category === tech);
      if (techQuestions) {
        // 每种技术随机选1-2题
        const count = Math.min(2, techQuestions.questions.length);
        const shuffled = techQuestions.questions.sort(() => Math.random() - 0.5).slice(0, count);
        questions.push(...shuffled.map(q => ({ category: tech, question: q })));
      }
    });

    // 打乱顺序
    return questions.sort(() => Math.random() - 0.5);
  },

  // 输入回答
  onAnswerInput(e) {
    this.setData({
      userAnswer: e.detail.value
    });
  },

  // 提交回答
  submitAnswer() {
    const { questionIndex, questions, userAnswer, answers } = this.data;

    answers.push({
      question: questions[questionIndex],
      answer: userAnswer,
      timestamp: Date.now()
    });

    // 下一题或完成
    if (questionIndex < questions.length - 1) {
      this.setData({
        questionIndex: questionIndex + 1,
        currentQuestion: questions[questionIndex + 1],
        userAnswer: '',
        answers: answers
      });
    } else {
      this.finishInterview(answers);
    }
  },

  // 完成面试
  finishInterview(answers) {
    // 生成评估报告
    const score = Math.floor(60 + Math.random() * 40);
    const evaluation = {
      overallScore: score,
      technicalScore: Math.floor(50 + Math.random() * 50),
      expressionScore: Math.floor(50 + Math.random() * 50),
      strengths: this.getStrengths(answers),
      weaknesses: this.getWeaknesses(answers),
      suggestions: this.getSuggestions(score)
    };

    this.setData({
      status: 'result',
      evaluation: evaluation
    });

    // 保存记录
    this.saveRecord(evaluation);
  },

  // 获取优势
  getStrengths(answers) {
    return [
      '回答思路清晰，表达有条理',
      '技术基础扎实',
      '能够结合实际项目经验'
    ];
  },

  // 获取劣势
  getWeaknesses(answers) {
    return [
      '部分知识点深度不够',
      '回答可以更加简洁'
    ];
  },

  // 获取建议
  getSuggestions(score) {
    if (score >= 90) {
      return '表现优秀，可以挑战更高级别的岗位';
    } else if (score >= 80) {
      return '整体表现良好，建议针对薄弱环节加强';
    } else if (score >= 70) {
      return '需要继续巩固基础知识，多做实战练习';
    } else {
      return '建议系统性地复习核心知识点，多刷面试题';
    }
  },

  // 保存记录
  saveRecord(evaluation) {
    const records = wx.getStorageSync('interviewRecords') || [];
    records.unshift({
      id: Date.now(),
      date: new Date().toLocaleString(),
      techStack: this.data.selectedTech.join(', '),
      round: this.data.selectedRound,
      score: evaluation.overallScore,
      suggestions: evaluation.suggestions
    });
    wx.setStorageSync('interviewRecords', records.slice(0, 20));
  },

  // 返回首页（重置到配置页）
  goBackHome() {
    this.setData({
      status: 'config',
      currentQuestion: null,
      questionIndex: 0,
      questions: [],
      userAnswer: '',
      answers: [],
      evaluation: null
    });
  },

  // 答题中退出，回到配置页
  goBackConfig() {
    wx.showModal({
      title: '确认退出',
      content: '当前面试进度不会保存，确定退出吗？',
      confirmText: '退出',
      confirmColor: '#000000',
      cancelText: '继续面试',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            status: 'config',
            currentQuestion: null,
            questionIndex: 0,
            questions: [],
            userAnswer: '',
            answers: []
          });
        }
      }
    });
  },

  // 重新开始
  restartInterview() {
    this.setData({
      status: 'config',
      currentQuestion: null,
      questionIndex: 0,
      answers: [],
      evaluation: null
    });
  }
})

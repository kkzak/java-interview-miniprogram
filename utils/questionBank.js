// 面试题库模块 - 题库数据
const questions = require('../data/questions.js').questions;

module.exports = {
  // 获取所有题目
  getAllQuestions() {
    return questions;
  },

  // 按难度筛选
  getQuestionsByLevel(level) {
    return questions.filter(q => q.level === level);
  },

  // 按分类筛选
  getQuestionsByCategory(category) {
    return questions.filter(q => q.category === category);
  },

  // 按难度和分类筛选
  getQuestions(level, category) {
    let result = questions;
    if (level) {
      result = result.filter(q => q.level === level);
    }
    if (category) {
      result = result.filter(q => q.category === category);
    }
    return result;
  },

  // 获取题目详情
  getQuestionById(id) {
    return questions.find(q => q.id === id);
  },

  // 搜索题目
  searchQuestions(keyword) {
    const lowerKeyword = keyword.toLowerCase();
    return questions.filter(q =>
      q.title.toLowerCase().includes(lowerKeyword) ||
      q.content.toLowerCase().includes(lowerKeyword) ||
      q.category.toLowerCase().includes(lowerKeyword)
    );
  },

  // 获取题目数量
  getQuestionCount() {
    return {
      total: questions.length,
      beginner: questions.filter(q => q.level === 'beginner').length,
      intermediate: questions.filter(q => q.level === 'intermediate').length,
      advanced: questions.filter(q => q.level === 'advanced').length
    };
  }
};

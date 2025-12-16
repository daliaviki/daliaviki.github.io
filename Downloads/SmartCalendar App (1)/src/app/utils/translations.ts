export const translations = {
  zh: {
    // Header
    appTitle: '智能家庭中心',
    appSubtitle: 'Smart Family Hub',
    currentUser: '当前用户',
    
    // Tabs
    calendar: '日历',
    tasks: '任务',
    rewards: '奖励',
    
    // Calendar
    today: '今天',
    day: '日',
    week: '周',
    month: '月',
    allMembers: '全部成员',
    more: '更多',
    lunarCalendar: '农历',
    gregorianCalendar: '公历',
    
    // Tasks
    taskProgress: '任务进度',
    starsEarnedToday: '今日已获得',
    stars: '星星',
    totalStars: '总星星',
    allTasks: '全部任务',
    pending: '待完成',
    completed: '已完成',
    noTasks: '暂无任务',
    study: '学习',
    chores: '家务',
    hobby: '兴趣',
    health: '健康',
    daily: '每日',
    dueToday: '今天',
    
    // Rewards
    myStars: '我的星星',
    parentAccount: '家长账号',
    weeklyEarned: '本周获得',
    rewardStore: '奖励商店',
    redemptionHistory: '兑换记录',
    redeem: '兑换',
    stillNeed: '还差',
    noRedemptionHistory: '暂无兑换记录',
    leaderboard: '家庭排行榜',
    
    // Common
    completionProgress: '完成进度',
    category: '分类',
    
    // Roles
    parent: '家长',
    child: '孩子',
    
    // Family members (example)
    mom: '妈妈',
    dad: '爸爸',
    xiaoming: '小明',
    xiaohong: '小红',
  },
  en: {
    // Header
    appTitle: 'Smart Family Hub',
    appSubtitle: 'Intelligent Family Center',
    currentUser: 'Current User',
    
    // Tabs
    calendar: 'Calendar',
    tasks: 'Tasks',
    rewards: 'Rewards',
    
    // Calendar
    today: 'Today',
    day: 'Day',
    week: 'Week',
    month: 'Month',
    allMembers: 'All Members',
    more: 'More',
    lunarCalendar: 'Lunar',
    gregorianCalendar: 'Gregorian',
    
    // Tasks
    taskProgress: 'Task Progress',
    starsEarnedToday: 'Stars Earned Today',
    stars: 'Stars',
    totalStars: 'Total Stars',
    allTasks: 'All Tasks',
    pending: 'Pending',
    completed: 'Completed',
    noTasks: 'No Tasks',
    study: 'Study',
    chores: 'Chores',
    hobby: 'Hobby',
    health: 'Health',
    daily: 'Daily',
    dueToday: 'Today',
    
    // Rewards
    myStars: 'My Stars',
    parentAccount: 'Parent Account',
    weeklyEarned: 'This Week',
    rewardStore: 'Reward Store',
    redemptionHistory: 'History',
    redeem: 'Redeem',
    stillNeed: 'Need',
    noRedemptionHistory: 'No History',
    leaderboard: 'Family Leaderboard',
    
    // Common
    completionProgress: 'Completion Progress',
    category: 'Category',
    
    // Roles
    parent: 'Parent',
    child: 'Child',
    
    // Family members (example)
    mom: 'Mom',
    dad: 'Dad',
    xiaoming: 'Xiaoming',
    xiaohong: 'Xiaohong',
  }
};

export type Language = 'zh' | 'en';
export type TranslationKey = keyof typeof translations.zh;

import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.mistong.ewt360',
  name: '升学e网通',
  groups: [
    {
      key: 1,
      name: '【ChangeMe】规则名称-2025-04-01 05:35:00',
      desc: '【ChangeMe】本规则由GKD网页端审查工具生成',
      rules: [
        {
          matches: ['@[vid="tv_time_countdown"]'],
          fastQuery: true,
          snapshotUrls: ['https://i.gkd.li/i/14881985'],
          activityIds: ['com.mistong.ewt360.ui.activity.SplashActivity'],
        },
      ],
    },
    {
      key: 2,
      name: '[ChangeMe]规则名称-2025-04-01 05:35:00',
      desc: '[ChangeMe]本规则由GKD网页端审查工具生成',
      rules: [
        {
          matches: ['@[vid="tv_pass"]'],
          fastQuery: true,
          snapshotUrls: ['https://i.gkd.li/i/14881985'],
          activityIds: [
            'com.mistong.ewt360.homework.view.homework.NewHomeworkVideoPlayActivity',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '返回任务列表按钮',
      desc: '匹配视频播放结束页面的返回任务列表按钮',
      rules: [
        {
          matches: ['@[vid="player_tv_menu_text"][text="返回任务列表"]'],
          fastQuery: true,
          snapshotUrls: ['https://i.gkd.li/i/1783675612863'],
          activityIds: [
            'com.mistong.ewt360.homework.view.homework.NewHomeworkVideoPlayActivity',
          ],
        },
      ],
    },
  ],
});

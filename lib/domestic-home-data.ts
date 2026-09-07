export const domesticLocalizationPlatforms = [
  {
    name: "统信 UOS",
    scope: "国产操作系统环境兼容性验证",
    target: null,
    targetTodo: "TODO：等待业务方确认客户端、服务端或两者适配对象",
    note: "TODO：等待业务方补充具体适配版本",
  },
  {
    name: "麒麟操作系统",
    scope: "国产操作系统环境部署验证",
    target: null,
    targetTodo: "TODO：等待业务方确认客户端、服务端或两者适配对象",
    note: "TODO：等待业务方补充具体适配版本",
  },
  {
    name: "ARM 架构",
    scope: "ARM 架构服务器环境部署",
    target: "主要对应服务端环境",
    targetTodo: "TODO：等待业务方确认是否同时覆盖客户端环境",
    note: "TODO：等待业务方补充具体适配平台",
  },
] as const

export const domesticLocalizationEcosystem = [
  {
    category: "CPU / 服务器",
    items: ["龙芯 Longson", "飞腾 Phytium", "鲲鹏 Kunpeng", "海光 Hygon", "兆芯 Zhaoxin"],
  },
  {
    category: "操作系统",
    items: ["银河麒麟 Kylinsoft", "统信 UOS UnionTech", "openEuler", "中科方德 NFS-China"],
  },
  {
    category: "数据库",
    items: ["达梦 DM", "人大金仓 Kingbase", "GaussDB"],
  },
  {
    category: "中间件 / 基础组件",
    items: ["Redis 兼容生态", "Kafka 兼容生态"],
  },
  {
    category: "部署与集成",
    items: ["对象存储（兼容主流协议）", "开放集成", "私有化部署（灵活可控）"],
  },
] as const

export const domesticProductComposition = [
  { name: "PC 客户端", description: "企业桌面即时通讯入口" },
  { name: "移动客户端", description: "iOS 与 Android 客户端" },
  { name: "管理后台", description: "管理组织、成员、群组与权限" },
  { name: "OpenIM Server", description: "消息、用户和群组服务端" },
  { name: "音视频通话服务", description: "实时音视频通话能力" },
  { name: "视频会议", description: "会议与屏幕共享能力" },
  { name: "SDK 与开放接口", description: "连接客户端与业务系统" },
] as const

export const domesticProductLines = [
  {
    name: "即时通讯",
    description: "提供单聊、群聊、多类型消息、多端同步及消息搜索能力。",
    href: "/product/im",
  },
  {
    name: "音视频通话",
    description: "提供语音通话、视频通话和多人视频会议能力。",
    href: "/product/audio-video",
  },
] as const

export const domesticManagementHighlights = [
  { name: "统一账号", description: "管理员集中创建、导入和管理企业成员账号" },
  { name: "组织通讯录", description: "按照部门和组织层级维护成员关系" },
  { name: "群组管理", description: "统一管理群成员、角色及群组规则" },
] as const

export const domesticIntegrationCapabilities = [
  { name: "多端 SDK", description: "将即时通讯能力接入自有客户端" },
  { name: "REST API", description: "管理用户、群组与业务消息" },
  { name: "Webhook", description: "接收消息、用户和群组事件" },
  { name: "自定义消息", description: "承载业务通知与自定义数据" },
] as const

export const domesticCommercialDelivery = [
  { name: "开源社区版", description: "OpenIM Server、多端 SDK 与基础 Demo" },
  { name: "商业基础版", description: "完整客户端、管理后台与商业授权" },
  { name: "商业高级版", description: "复杂部署、会议与技术支持" },
] as const

export const domesticDeliverySupport = [
  { name: "商业授权" },
  { name: "部署文档" },
  { name: "产品交付清单" },
  { name: "国产化兼容说明" },
  { name: "技术支持" },
  { name: "版本升级说明" },
] as const

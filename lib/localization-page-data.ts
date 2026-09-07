export const localizationEcosystemGroups = [
  { category: "国产 CPU 适配", items: ["鲲鹏", "飞腾", "龙芯", "海光", "兆芯", "申威"] },
  { category: "国产操作系统", items: ["统信 UOS", "麒麟", "深度 Deepin", "中科方德", "普华", "中标麒麟"] },
  { category: "国产数据库", items: ["达梦", "人大金仓", "神通", "南大通用", "瀚高", "OceanBase"] },
  { category: "国产中间件", items: ["东方通", "宝兰德", "金蝶", "普元", "中创", "华宇"] },
] as const

export const compatibilityRows = [
  { category: "CPU", product: "鲲鹏、飞腾", target: "OpenIM Server", status: "已支持", note: "支持国产 ARM 服务端运行环境" },
  { category: "CPU", product: "龙芯、海光、兆芯", target: "OpenIM Server", status: "项目适配", note: "根据 CPU 架构与操作系统组合确认" },
  { category: "操作系统", product: "银河麒麟、统信 UOS", target: "PC 客户端", status: "已支持", note: "具体发行版与桌面环境按项目确认" },
  { category: "操作系统", product: "openEuler、中科方德", target: "PC 客户端、服务端", status: "项目适配", note: "根据项目软硬件环境完成验证" },
  { category: "数据库", product: "达梦、人大金仓、GaussDB", target: "OpenIM Server 数据组件", status: "项目适配", note: "根据数据库环境和项目配置确认" },
  { category: "中间件", product: "Redis、Kafka、对象存储", target: "OpenIM Server 基础组件", status: "项目适配", note: "根据组件环境与协议兼容性确认" },
  { category: "PC 客户端", product: "Electron、Linux、统信 UOS、银河麒麟", target: "OpenIM PC 客户端", status: "已支持", note: "支持国产桌面环境运行" },
  { category: "移动客户端", product: "HarmonyOS 原生方案", target: "OpenIM 移动客户端", status: "已支持", note: "适用于需要原生开发的项目" },
  { category: "移动客户端", product: "Flutter 鸿蒙适配方案", target: "OpenIM 移动客户端", status: "项目适配", note: "根据现有 Flutter 工程与项目要求确认" },
  { category: "移动客户端", product: "Android 客户端", target: "OpenIM 移动客户端", status: "已支持", note: "支持现有 Android 客户端运行与集成" },
  { category: "服务端", product: "Go、ARM、鲲鹏、飞腾、树莓派", target: "OpenIM Server", status: "已支持", note: "具备跨平台编译与 ARM 环境运行能力" },
] as const

// 数据源模式配置
// 'local' = 纯浏览器 IndexedDB (Dexie)，打开即用，不需要后端
// 'pocketbase' = 局域网/服务器共享，依赖 pb/pocketbase.exe 在 8090 端口
// 个人单机使用优先 local；切回 pocketbase 改这两行即可
export const DATA_SOURCE_MODE = 'local'
export const POCKETBASE_URL = 'http://127.0.0.1:8090'

// 种子数据：首次打开应用时若 IndexedDB 为空，自动填充示例数据
// 用户可以在「数据管理」页导入/清空/导出，永远可恢复
export const SEED_DEVICES = [
  {
    id: 'seed-ast-001',
    hospitalName: '示例客户A（演示）',
    category: '办公设备',
    machineCode: 'AST-001',
    serialNumber: 'SN20240315A',
    modelConfig: 'Model A-100',
    purchaseDate: '2022-03-15',
    warrantyEndDate: '2025-03-15',
    nextMaintenanceDate: '2027-01-05',
    location: 'A栋 3 楼 301 室',
    contactPerson: '示例联系人A',
    contactPhone: '021-6403****',
    notes: '高强度使用，每季度保养'
  },
  {
    id: 'seed-ast-002',
    hospitalName: '示例客户B（演示）',
    category: '生产设备',
    machineCode: 'AST-002',
    serialNumber: 'MX20231120B',
    modelConfig: 'Model B-200',
    purchaseDate: '2021-11-20',
    warrantyEndDate: '2024-11-20',
    nextMaintenanceDate: '2026-12-12',
    location: '北区仓库 5 号位',
    contactPerson: '示例联系人B',
    contactPhone: '010-6915****',
    notes: '关键资产，需月度巡检'
  },
  {
    id: 'seed-ast-003',
    hospitalName: '示例客户C（演示）',
    category: '检测设备',
    machineCode: 'AST-003',
    serialNumber: 'BC20240708C',
    modelConfig: 'Model C-300',
    purchaseDate: '2020-07-08',
    warrantyEndDate: '2023-07-08',
    nextMaintenanceDate: '2027-02-04',
    location: '检测车间 B 组',
    contactPerson: '示例联系人C',
    contactPhone: '020-8775****',
    notes: '保修已过期，签了延保合同'
  },
  {
    id: 'seed-ast-004',
    hospitalName: '示例客户D（演示）',
    category: '办公设备',
    machineCode: 'AST-004',
    serialNumber: 'MR20220105D',
    modelConfig: 'Model D-400',
    purchaseDate: '2019-01-05',
    warrantyEndDate: '2026-01-05',
    nextMaintenanceDate: '2027-03-06',
    location: 'A栋 1 楼 101 室',
    contactPerson: '示例联系人D',
    contactPhone: '028-8542****',
    notes: '三年保修期内'
  },
  {
    id: 'seed-ast-005',
    hospitalName: '示例客户E（演示）',
    category: '仓储设备',
    machineCode: 'AST-005',
    serialNumber: 'OR20240418E',
    modelConfig: 'Model E-500',
    purchaseDate: '2023-04-18',
    warrantyEndDate: '2025-04-18',
    nextMaintenanceDate: '2027-01-20',
    location: '仓储区 7 号间',
    contactPerson: '示例联系人E',
    contactPhone: '0755-2553****',
    notes: '高精度作业设备'
  }
]

export const SEED_RECORDS = [
  { id: 'seed-rec-1', deviceName: '示例客户A（演示） / AST-001', deviceId: 'seed-ast-001', maintenanceDate: '2026-03-10', title: '季度保养', technician: '赵师傅', content: '更换冷却液、校准传感器', cost: 12000, status: '已完成' },
  { id: 'seed-rec-2', deviceName: '示例客户A（演示） / AST-001', deviceId: 'seed-ast-001', maintenanceDate: '2025-12-10', title: '年度大保养', technician: '赵师傅', content: '部件清洁、机械臂润滑、安全测试', cost: 35000, status: '已完成' },
  { id: 'seed-rec-3', deviceName: '示例客户B（演示） / AST-002', deviceId: 'seed-ast-002', maintenanceDate: '2026-05-22', title: '月度巡检', technician: '厂家工程师', content: '电池更换、流量计校准', cost: 800, status: '已完成' },
  { id: 'seed-rec-4', deviceName: '示例客户C（演示） / AST-003', deviceId: 'seed-ast-003', maintenanceDate: '2026-06-15', title: '半年保养', technician: '王技师', content: '更换泵管、清洗检测杯', cost: 4500, status: '已完成' },
  { id: 'seed-rec-5', deviceName: '示例客户D（演示） / AST-004', deviceId: 'seed-ast-004', maintenanceDate: '2026-04-28', title: '季度保养', technician: '厂家工程师', content: '冷却部件维护、精度均匀度测试', cost: 18000, status: '已完成' },
  { id: 'seed-rec-6', deviceName: '示例客户E（演示） / AST-005', deviceId: 'seed-ast-005', maintenanceDate: '2026-07-05', title: '月度巡检', technician: '厂家工程师', content: '机械精度校准、软件升级到 v3.2', cost: 0, status: '已完成' }
]

export const SEED_USERS = [
  { id: 'seed-admin', username: 'admin', password: 'change-me-on-first-run', role: 'admin', name: '系统管理员' },
  { id: 'seed-viewer', username: 'viewer', password: 'change-me-on-first-run', role: 'viewer', name: '只读用户' }
] // Demo accounts — change the passwords before any shared deployment. Do not use these placeholder values in production.

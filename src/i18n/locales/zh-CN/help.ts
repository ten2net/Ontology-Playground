/** 帮助弹窗中文文案。{0}/{1} 为可信的内联标记片段。 */
export const help = {
  'help.title': '如何使用 Ontology Playground（预览版）',
  'help.explore.title': '探索图谱',
  'help.explore.body':
    '点击任意<strong>实体类型</strong>（彩色节点）查看其属性、关系和数据绑定。' +
    '点击<strong>关系连线</strong>查看实体之间如何连接。使用左下角的控件缩放和重置布局。' +
    '<br /><br />' +
    '超大的本体会以有限的<strong>语义概览</strong>打开，而不是一次性绘制所有实体。' +
    '使用其中的搜索和细节控件浏览层级。标有 <strong>+N</strong> 的虚线节点表示还有隐藏的邻居；' +
    '选中它并点击节点旁的<strong>显示邻居</strong>操作即可展开，而不会移动屏幕上已有的实体。' +
    '在语义概览中使用<strong>隐藏已显示的邻居</strong>可再次折叠该节点的展开。' +
    '若视图已达上限，概览会说明还有多少邻居被隐藏，并提示先隐藏一个已显示的邻居再展开另一个。' +
    '更改细节级别会开始一个不带焦点的新层级投影，清除当前选择并折叠节点特有的展开。' +
    '点击细节滑块两侧可切换跳数，也可拖动滑块或使用方向键。' +
    '选中某个实体会为其所有可见关系加上标签；' +
    '悬停或选中某条连接也会显示该关系的名称。' +
    '搜索与筛选仍可跳转到完整本体中的任意实体。',
  'help.quests.title': '完成任务',
  'help.quests.body':
    '从左侧面板选择一个任务开启引导式旅程。按照说明点击特定的实体' +
    '或关系。完成所有步骤即可获得<strong>徽章</strong>和<strong>积分</strong>！',
  'help.query.title': '提出自然语言问题',
  'help.query.body':
    '使用右下角的查询 playground 提出问题，例如"显示黄金等级客户"或' +
    '"哪些产品来自埃塞俄比亚？"。图谱会高亮相关的实体和关系。',
  'help.bindings.title': '查看数据绑定',
  'help.bindings.body':
    '选中某个实体类型时，检查器会显示本体属性如何映射到数据湖仓中的真实数据源，' +
    '包括湖仓表和语义模型。',
  'help.about.title': '关于 Microsoft Fabric IQ 本体',
  'help.about.body':
    '本体是业务共享的、机器可理解的词汇表。它定义实体类型（如客户、产品）、' +
    '其属性和关系。本演示使用虚构的"Fourth Coffee"来说明这些概念。',
  'help.shortcuts.title': '键盘快捷键',
  'help.shortcuts.palette': '打开命令面板',
  'help.shortcuts.help': '打开此帮助对话框',
  'help.shortcuts.close': '关闭任意对话框',
  'help.shortcuts.navigate': '浏览面板结果',
  'help.shortcuts.select': '选择面板命令',
  'help.gotIt': '知道了！',
} as const;

/**
 * Chinese translations for quest / query content.
 *
 * Kept as a source-string → translation map so both the static quests and the
 * generated quests (whose text contains interpolated entity names) can be
 * localized without changing their data structures or the English defaults
 * relied on by existing tests.
 */
import type { Language } from '../i18n';

const ZH: Record<string, string> = {
  'A Relationship is a typed, directional link between entity types. For example, \'Customer places Order\' defines how customers connect to their orders. Relationships can have attributes like quantity or confidence.': '关系（Relationship）是实体类型之间带类型的有向连接。例如，"客户下订单"定义了客户与其订单如何关联。关系可以带有数量或置信度等属性。',
  'An Entity Type is a reusable logical model of a real-world concept (like Customer, Product, or Order). It standardizes the name, description, identifiers, and properties so every team means the same thing when using a term.': '实体类型（Entity Type）是现实世界概念（如客户、产品或订单）的可复用逻辑模型。它标准化了名称、描述、标识符和属性，让每个团队在使用某个术语时含义一致。',
  "Arif Ramadhan's orders:\\n• ORD-2025-001 - $12.50 (Completed)\\n  Items: Ethiopian Single Origin x2, Colombian Latte x1\\n  Store: Downtown Seattle": "Arif Ramadhan 的订单：\\n• ORD-2025-001 - $12.50（已完成）\\n  商品：埃塞俄比亚单一产地 x2、哥伦比亚拿铁 x1\\n  门店：西雅图市中心店",
  'Bean Detective': '咖啡豆侦探',
  'Binding Expert': '绑定专家',
  "Check the Product entity's binding and note the source and table": '查看 Product 实体的绑定，并记录其数据源和表',
  'Click on the Customer entity to learn about customers': '点击 Customer 实体了解客户',
  'Click on the Shipment entity': '点击 Shipment 实体',
  'Click the connecting edge': '点击连接线',
  'Click the line connecting Supplier to Product': '点击连接 Supplier 与 Product 的线',
  'Connection Master': '连接大师',
  'Data Binding Discovery': '数据绑定发现',
  'Data Scholar': '数据学者',
  'Discover the core building blocks of the Fourth Coffee ontology by exploring entity types.': '通过探索实体类型，发现 Fourth Coffee 本体的核心构建块。',
  'Entity Explorer': '实体探索者',
  'Examine how Customer properties map to source columns': '查看 Customer 属性如何映射到源列',
  "Explore the 'contains' relationship to see how products appear in orders": '探索 "contains" 关系，了解产品如何出现在订单中',
  "Explore the 'sentBy' relationship to Supplier": '探索指向 Supplier 的 "sentBy" 关系',
  'Explore the relationships between entities': '探索实体之间的关系',
  'Finally, check out the Store entity': '最后，查看 Store 实体',
  "Finally, see the 'places' relationship showing who placed the order": '最后，查看 "places" 关系，了解是谁下的订单',
  'Find the Hub': '找到枢纽',
  'Find the relationship from Customer to Order': '找到从 Customer 到 Order 的关系',
  'Find the ☕ coffee cup icon': '找到 ☕ 咖啡杯图标',
  'Find the 📦 package icon': '找到 📦 包裹图标',
  'Find the 🚚 truck icon': '找到 🚚 卡车图标',
  "Follow the 'deliveredTo' relationship to Store": '沿着 "deliveredTo" 关系找到 Store',
  "Follow the 'sourcedFrom' relationship to Product": '沿着 "sourcedFrom" 关系找到 Product',
  'Found 1 Gold tier customer:\\n• Arif Ramadhan (CUST-001) - Gold tier since 2024': '找到 1 位黄金等级客户：\\n• Arif Ramadhan (CUST-001) - 自 2024 年起为黄金等级',
  'Found 1 Platinum tier customer:\\n• Jaroslav Cerny (CUST-002) - Platinum tier\\n  Total spend: $3,420.00\\n  Member since: Jan 2023': '找到 1 位白金等级客户：\\n• Jaroslav Cerny (CUST-002) - 白金等级\\n  总消费：$3,420.00\\n  自 2023 年 1 月起为会员',
  'Found 1 product from Ethiopia:\\n• Ethiopian Single Origin (☕ Brewed) - $4.50\\n  Sourced from: Ethiopia Highlands Farm': '找到 1 款来自埃塞俄比亚的产品：\\n• 埃塞俄比亚单一产地（☕ 冲泡）- $4.50\\n  来源：埃塞俄比亚高地农场',
  'Found 2 organic products:\\n• Ethiopian Single Origin (Brewed) - $4.50 🌱\\n• Nebula Cold Brew (Cold Brew) - $5.25 🌱': '找到 2 款有机产品：\\n• 埃塞俄比亚单一产地（冲泡）- $4.50 🌱\\n• Nebula 冷萃（冷萃）- $5.25 🌱',
  'Found 2 stores in Seattle:\\n• Fourth Coffee - Downtown Seattle (45 seats)\\n• Fourth Coffee - Capitol Hill (32 seats)': '在西雅图找到 2 家门店：\\n• Fourth Coffee - 西雅图市中心店（45 个座位）\\n• Fourth Coffee - 国会山店（32 个座位）',
  'How does ${fromEntity.name} connect to ${toEntity.name}?': '${fromEntity.name} 与 ${toEntity.name} 是如何连接的？',
  'How does ${sampleEntities[0].name} relate to ${sampleEntities[1].name}?': '${sampleEntities[0].name} 与 ${sampleEntities[1].name} 有什么关系？',
  'Hub Detective': '枢纽侦探',
  'Learn how ontology concepts connect to real data platform sources.': '了解本体概念如何连接到真实的数据平台源。',
  'Learn to ask questions using natural language queries.': '学习使用自然语言查询来提问。',
  'Locate the 🏪 store icon': '找到 🏪 门店图标',
  'Look at the Data Bindings card under Product': '查看 Product 下方的数据绑定卡片',
  'Look at the connection between Order and Product': '查看 Order 与 Product 之间的连接',
  "Look for the 'Data Bindings' section in the inspector": '在检查器中查找 "数据绑定" 部分',
  'Look for the 👤 icon in the graph': '在图中查找 👤 图标',
  'Meet the Entities': '认识实体',
  "Notice how 'name' maps to 'full_name' in the source": '注意 "name" 如何映射到源中的 "full_name"',
  "Now ask: 'Which products come from Ethiopia?'": '现在提问："哪些产品来自埃塞俄比亚？"',
  'Now explore the Product entity': '现在探索 Product 实体',
  'One more connection to go!': '还剩一个连接！',
  'Path Pioneer': '路径先锋',
  'Property Detective': '属性侦探',
  'Query Explorer': '查询探索者',
  'Query Wizard': '查询向导',
  'Relationship Navigator': '关系导航者',
  'See where shipments come from': '查看发货来自哪里',
  'See where shipments go': '查看发货去往哪里',
  'Select the Customer entity and view its data bindings': '选择 Customer 实体并查看其数据绑定',
  'Start at the Supplier entity - this is where beans originate': '从 Supplier 实体开始——这里是咖啡豆的起源地',
  'Supply Chain Master': '供应链大师',
  'Supply Chain Navigator': '供应链导航者',
  'Supply chain for Colombian Latte:\\n• Bean Origin: Colombia 🇨🇴\\n• Supplier: Colombian Mountain Roasters\\n• Certification: Rainforest Alliance 🌿\\n• Latest Shipment: SHIP-001 (Delivered Jan 27)': '哥伦比亚拿铁的供应链：\\n• 咖啡豆产地：哥伦比亚 🇨🇴\\n• 供应商：Colombian Mountain Roasters\\n• 认证：雨林联盟 🌿\\n• 最新发货：SHIP-001（1 月 27 日送达）',
  'The Bean Trail': '咖啡豆之旅',
  'The Full Journey': '完整旅程',
  'This follows the Customer → Order relationship': '这沿着 Customer → Order 关系',
  'Trace the journey of a coffee bean from supplier to customer by following relationships.': '沿着关系追踪咖啡豆从供应商到客户的旅程。',
  "Try a traversal query: 'What orders did Arif Ramadhan place?'": '尝试一个遍历查询："Arif Ramadhan 下过哪些订单？"',
  "Try asking: 'Show me all Gold tier customers'": '试着提问："显示所有黄金等级客户"',
  'Type in the Natural Language Query playground': '在自然语言查询区输入',
  'Type in the query playground': '在查询区输入',
  'Understand how shipments connect suppliers to stores.': '了解发货如何将供应商与门店连接起来。',
  'Use natural language to filter by origin': '使用自然语言按产地筛选',
  "What is ${sampleEntities[0]?.name || 'an entity'}?": '${sampleEntities[0]?.name || "一个实体"} 是什么？',
};

/** Translate a quest/query content string into the requested language.
 * English and unknown strings are returned unchanged. */
export function localizeQuestText(text: string, language: Language): string {
  if (language === 'en') return text;
  return ZH[text] ?? text;
}

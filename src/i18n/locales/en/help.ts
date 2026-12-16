/** Help modal English strings. Values in {0}/{1} are trusted inline markup. */
export const help = {
  'help.title': 'How to Use Ontology Playground (Preview)',
  'help.explore.title': 'Explore the Graph',
  'help.explore.body':
    'Click on any <strong>entity type</strong> (colored node) to see its properties, relationships, and data bindings. ' +
    'Click on <strong>relationship lines</strong> to see how entities connect. Use the controls in the bottom-left to zoom and reset the layout.' +
    '<br /><br />' +
    'Very large ontologies open as a bounded <strong>semantic overview</strong> instead of drawing every entity at once. ' +
    'Use its search and detail controls to navigate the hierarchy. A dashed node labeled <strong>+N</strong> has hidden neighbors; ' +
    'select it and choose the <strong>Show neighbors</strong> action beside the node to expand it without moving the entities already on screen. ' +
    'Use <strong>Hide shown neighbors</strong> in the Semantic overview to collapse that node-specific expansion again. ' +
    'If the view limit is full, the overview explains how many neighbors remain hidden and asks you to hide a shown neighborhood before expanding another. ' +
    'Changing the detail level starts an unfocused hierarchy projection, clears the current selection, and collapses node-specific expansions. ' +
    'Click either side of the detail slider thumb to change hops, drag the thumb, or use the arrow keys. ' +
    'Selecting an entity labels every visible relationship connected to it; ' +
    'hovering over or selecting a connection also shows that relationship’s name. ' +
    'Search &amp; Filter can still jump to any entity in the complete ontology.',
  'help.quests.title': 'Complete Quests',
  'help.quests.body':
    'Select a quest from the left panel to start a guided journey. Follow the instructions to click on specific entities ' +
    'or relationships. Complete all steps to earn <strong>badges</strong> and <strong>points</strong>!',
  'help.query.title': 'Ask Natural Language Questions',
  'help.query.body':
    'Use the query playground in the bottom-right to ask questions like “Show me Gold tier customers” or ' +
    '“Which products come from Ethiopia?”. The graph will highlight relevant entities and relationships.',
  'help.bindings.title': 'View Data Bindings',
  'help.bindings.body':
    'When you select an entity type, the inspector shows how ontology properties map to real data sources in a data lakehouse, ' +
    'including lakehouse tables and semantic models.',
  'help.about.title': 'About Microsoft Fabric IQ Ontology',
  'help.about.body':
    'An ontology is a shared, machine-understandable vocabulary of your business. It defines entity types (like Customer, Product), ' +
    'their properties, and relationships. This demo uses a fictional “Fourth Coffee” to illustrate these concepts.',
  'help.shortcuts.title': 'Keyboard Shortcuts',
  'help.shortcuts.palette': 'Open command palette',
  'help.shortcuts.help': 'Open this help dialog',
  'help.shortcuts.close': 'Close any dialog',
  'help.shortcuts.navigate': 'Navigate palette results',
  'help.shortcuts.select': 'Select palette command',
  'help.gotIt': 'Got it!',
} as const;

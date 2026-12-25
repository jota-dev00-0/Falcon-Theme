import { readFileSync, writeFileSync } from 'node:fs';

const palettes = {
  dark: {
    name: 'Falcon Dark', bg: '#0B1423', editor: '#0D1728', side: '#0B1525',
    raised: '#142238', hover: '#1B3048', border: '#24536A',
    fg: '#F2D59A', muted: '#C4B28D', dim: '#AB9D83',
    accent: '#16CBE5', accentText: '#071623', gold: '#F2C66F',
    blue: '#68C8F2', purple: '#E994D6', green: '#83D7A6',
    orange: '#FF9865', red: '#FF8587', comment: '#A3A9B7',
    variable: '#F2D59A', sign: '#78B9D1', functionColor: '#FFB49A',
    property: '#F2D59A', parameter: '#F2D59A', typeColor: '#68C8F2',
    stringColor: '#B9A7FF',
    selection: '#21465D', line: '#162339', button: '#08778E', buttonFg: '#FFFFFF',
    ansi: ['#172437','#FF8587','#83D7A6','#F2C66F','#68C8F2','#E994D6','#16CBE5','#E8D7B3',
      '#78879B','#FFAAAA','#A4E9BC','#FFE09B','#93DBFF','#F4B5E6','#7DE9F5','#FFF0D0']
  },
  light: {
    name: 'Falcon Light', bg: '#EED8BC', editor: '#F5E7CF', side: '#EFD9BE',
    raised: '#E8CDAA', hover: '#E5C59D', border: '#B88955',
    fg: '#172738', muted: '#48515A', dim: '#515760',
    accent: '#075B80', accentText: '#FFFFFF', gold: '#875000',
    blue: '#075B80', purple: '#713B86', green: '#24633E',
    orange: '#8D420C', red: '#A12E35', comment: '#505965',
    variable: '#286C96', sign: '#765337', functionColor: '#075B80',
    property: '#356339', parameter: '#356339', typeColor: '#145579',
    stringColor: '#176C70',
    selection: '#D6BD98', line: '#EDDBC0', button: '#875000', buttonFg: '#FFFFFF'
  }
};
palettes.light.ansi = ['#233244','#A12E35','#24633E','#875000','#075B80','#713B86','#00636B','#D5C0A2',
  '#505965','#B52E38','#277044','#925500','#00618C','#824593','#006971','#FFF3DC'];

function theme(p, dark) {
  const colors = {
    'foreground': p.fg, 'descriptionForeground': p.muted, 'disabledForeground': p.dim,
    'focusBorder': p.accent, 'selection.background': p.selection,
    'widget.shadow': dark ? '#00000060' : '#60402030',
    'errorForeground': p.red, 'icon.foreground': p.muted,
    'titleBar.activeBackground': p.bg, 'titleBar.activeForeground': p.fg,
    'titleBar.inactiveBackground': p.side, 'titleBar.inactiveForeground': p.muted,
    'titleBar.border': p.border, 'menubar.selectionBackground': p.hover,
    'menubar.selectionForeground': p.fg, 'menu.background': p.raised,
    'menu.foreground': p.fg, 'menu.selectionBackground': p.selection,
    'menu.selectionForeground': p.fg, 'menu.border': p.border,
    'activityBar.background': p.bg, 'activityBar.foreground': p.accent,
    'activityBar.inactiveForeground': p.muted, 'activityBar.border': p.border,
    'activityBarBadge.background': p.gold, 'activityBarBadge.foreground': dark ? '#101827' : '#FFFFFF',
    'sideBar.background': p.side, 'sideBar.foreground': p.fg, 'sideBar.border': p.border,
    'sideBarTitle.foreground': p.fg, 'sideBarSectionHeader.background': p.side,
    'sideBarSectionHeader.foreground': p.fg, 'sideBarSectionHeader.border': p.border,
    'list.activeSelectionBackground': p.selection, 'list.activeSelectionForeground': p.fg,
    'list.inactiveSelectionBackground': p.selection, 'list.inactiveSelectionForeground': p.fg,
    'list.hoverBackground': p.hover, 'list.hoverForeground': p.fg,
    'list.focusBackground': p.selection, 'list.focusForeground': p.fg,
    'list.highlightForeground': p.accent, 'list.focusOutline': p.accent,
    'tree.indentGuidesStroke': p.border,
    'editor.background': p.editor, 'editor.foreground': p.fg,
    'editorLineNumber.foreground': p.dim, 'editorLineNumber.activeForeground': p.gold,
    'editorCursor.foreground': p.accent, 'editor.selectionBackground': p.selection,
    'editor.inactiveSelectionBackground': p.selection,
    'editor.selectionHighlightBackground': dark ? '#16CBE530' : '#B8895540',
    'editor.lineHighlightBackground': p.line, 'editor.lineHighlightBorder': p.line,
    'editorWhitespace.foreground': p.dim, 'editorIndentGuide.background1': p.border,
    'editorIndentGuide.activeBackground1': p.muted, 'editorRuler.foreground': p.border,
    'editorBracketMatch.background': p.selection, 'editorBracketMatch.border': p.accent,
    'editor.findMatchBackground': p.selection, 'editor.findMatchBorder': p.accent,
    'editor.findMatchHighlightBackground': dark ? '#F2C66F45' : '#B8895560',
    'editorBracketHighlight.foreground1': p.gold, 'editorBracketHighlight.foreground2': p.blue,
    'editorBracketHighlight.foreground3': p.purple, 'editorBracketHighlight.foreground4': p.green,
    'editorBracketHighlight.foreground5': p.orange, 'editorBracketHighlight.foreground6': p.red,
    'editorGutter.background': p.editor, 'editorGutter.addedBackground': p.green,
    'editorGutter.modifiedBackground': p.blue, 'editorGutter.deletedBackground': p.red,
    'editorGroupHeader.tabsBackground': p.bg, 'editorGroup.border': p.border,
    'tab.activeBackground': p.editor, 'tab.activeForeground': p.fg,
    'tab.activeBorderTop': p.accent, 'tab.inactiveBackground': p.bg,
    'tab.inactiveForeground': p.muted, 'tab.border': p.border,
    'tab.hoverBackground': p.hover, 'tab.hoverForeground': p.fg,
    'breadcrumb.foreground': p.muted, 'breadcrumb.focusForeground': p.fg,
    'breadcrumb.activeSelectionForeground': p.accent,
    'statusBar.background': p.bg, 'statusBar.foreground': p.fg, 'statusBar.border': p.border,
    'statusBar.noFolderBackground': p.bg, 'statusBar.debuggingBackground': p.gold,
    'statusBar.debuggingForeground': dark ? '#101827' : '#172738',
    'statusBarItem.remoteBackground': p.button, 'statusBarItem.remoteForeground': p.buttonFg,
    'statusBarItem.hoverBackground': p.hover,
    'panel.background': p.side, 'panel.border': p.border,
    'panelTitle.activeForeground': p.fg, 'panelTitle.activeBorder': p.accent,
    'panelTitle.inactiveForeground': p.muted,
    'terminal.background': p.editor, 'terminal.foreground': p.fg,
    'terminalCursor.foreground': p.accent, 'terminal.selectionBackground': p.selection,
    'input.background': p.editor, 'input.foreground': p.fg, 'input.border': p.border,
    'input.placeholderForeground': p.muted, 'inputOption.activeBorder': p.accent,
    'dropdown.background': p.editor, 'dropdown.foreground': p.fg, 'dropdown.border': p.border,
    'button.background': p.button, 'button.foreground': p.buttonFg,
    'button.hoverBackground': dark ? '#08667A' : '#704100',
    'button.secondaryBackground': p.raised, 'button.secondaryForeground': p.fg,
    'button.secondaryHoverBackground': p.hover,
    'badge.background': p.button, 'badge.foreground': p.buttonFg,
    'quickInput.background': p.raised, 'quickInput.foreground': p.fg,
    'quickInputList.focusBackground': p.selection, 'quickInputList.focusForeground': p.fg,
    'editorWidget.background': p.raised, 'editorWidget.foreground': p.fg, 'editorWidget.border': p.border,
    'editorSuggestWidget.background': p.raised, 'editorSuggestWidget.foreground': p.fg,
    'editorSuggestWidget.selectedBackground': p.selection, 'editorSuggestWidget.highlightForeground': p.accent,
    'notifications.background': p.raised, 'notifications.foreground': p.fg, 'notifications.border': p.border,
    'editorError.foreground': p.red, 'editorWarning.foreground': p.orange,
    'editorInfo.foreground': p.blue, 'problemsErrorIcon.foreground': p.red,
    'problemsWarningIcon.foreground': p.orange, 'problemsInfoIcon.foreground': p.blue,
    'gitDecoration.addedResourceForeground': p.green, 'gitDecoration.modifiedResourceForeground': p.orange,
    'gitDecoration.deletedResourceForeground': p.red
  };
  const ansiNames = ['Black','Red','Green','Yellow','Blue','Magenta','Cyan','White','BrightBlack','BrightRed','BrightGreen','BrightYellow','BrightBlue','BrightMagenta','BrightCyan','BrightWhite'];
  ansiNames.forEach((n, i) => colors['terminal.ansi' + n] = p.ansi[i]);
  const groups = [
    ['Comments', ['comment', 'punctuation.definition.comment'], p.comment, 'italic'],
    ['Keywords', ['keyword', 'storage.type', 'storage.modifier'], p.blue],
    ['Control flow', ['keyword.control'], p.purple],
    ['Strings', ['string', 'string.quoted'], p.stringColor],
    ['Escapes', ['constant.character.escape', 'constant.character.format'], p.orange],
    ['Numbers and constants', ['constant.numeric', 'constant.language', 'constant.other'], p.orange],
    ['Functions', ['entity.name.function', 'support.function', 'variable.function'], dark ? p.functionColor : p.gold],
    ['Types', ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], p.typeColor],
    ['Namespaces', ['entity.name.namespace', 'entity.name.package', 'support.module'], dark ? p.fg : p.variable],
    ['Variables', ['variable', 'variable.other'], p.variable],
    ['Parameters', ['variable.parameter'], p.parameter],
    ['Properties', ['variable.other.property', 'support.variable.property'], p.property],
    ['Operators and punctuation', ['keyword.operator', 'punctuation'], p.sign],
    ['Tags', ['entity.name.tag'], p.blue],
    ['Attributes', ['entity.other.attribute-name'], p.gold],
    ['Invalid', ['invalid', 'invalid.illegal'], p.red, 'underline'],
    ['Markdown headings', ['markup.heading', 'entity.name.section'], p.blue, 'bold'],
    ['Markdown links', ['markup.underline.link', 'string.other.link'], p.blue, 'underline'],
    ['Markdown emphasis', ['markup.bold'], p.fg, 'bold'],
    ['Markdown italics', ['markup.italic'], p.fg, 'italic'],
    ['Diff additions', ['markup.inserted'], p.green],
    ['Diff deletions', ['markup.deleted'], p.red]
  ];
  const tokenColors = groups.map(([name, scope, foreground, fontStyle]) => ({
    name, scope, settings: { foreground, ...(fontStyle ? { fontStyle } : {}) }
  }));
  const semanticTokenColors = {
    namespace: dark ? p.fg : p.variable, type: p.typeColor, class: p.typeColor, enum: p.typeColor, interface: p.typeColor,
    struct: p.typeColor, typeParameter: p.typeColor, parameter: p.parameter, variable: p.variable,
    property: p.property, operator: p.sign, enumMember: p.orange,
    function: dark ? p.functionColor : p.gold, method: dark ? p.functionColor : p.gold,
    macro: p.purple, keyword: p.purple, string: p.stringColor, number: p.orange,
    comment: { foreground: p.comment, italic: true },
    'variable.readonly': p.orange, 'property.readonly': p.orange
  };
  return { name: p.name, type: dark ? 'dark' : 'light', semanticHighlighting: true, colors, tokenColors, semanticTokenColors };
}

for (const [key, p] of Object.entries(palettes)) {
  const path = new URL('../themes/falcon-' + key + '.json', import.meta.url);
  const content = JSON.stringify(theme(p, key === 'dark'), null, 2) + '\n';
  if (process.argv.includes('--check')) {
    if (readFileSync(path, 'utf8') !== content) throw new Error('Regenerate ' + path.pathname + ' with npm run build');
  } else writeFileSync(path, content);
}

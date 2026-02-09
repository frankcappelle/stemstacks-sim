export type TokenType = 'whitespace' | 'keyword-def' | 'keyword-control' | 'keyword-stack' | 'keyword-logic' | 'keyword-stem' | 'number' | 'comment' | 'text';

export const getTokenType = (token: string): TokenType => {
    if (/^\s+$/.test(token)) return 'whitespace';

    const lowerToken = token.toLowerCase();

    // Definitions
    if (token === ':' || token === ';') return 'keyword-def';

    // Control structures
    const controlWords = ['if', 'else', 'then', 'begin', 'again', 'until', 'while', 'repeat', 'do', 'loop', '+loop'];
    if (controlWords.includes(lowerToken)) return 'keyword-control';

    // Stack manipulation
    const stackWords = ['dup', 'drop', 'swap', 'over', 'rot', 'nip', 'tuck'];
    if (stackWords.includes(lowerToken)) return 'keyword-stack';

    // Arithmetic / Logic
    const logicWords = ['+', '-', '*', '/', 'mod', 'and', 'or', 'xor', 'invert', '=', '<', '>', '<>', '<=', '>='];
    if (logicWords.includes(lowerToken)) return 'keyword-logic';

    // StemCube specific / Memory
    const stemWords = ['port1', 'port2', 'port3', 'port4', 'port5', 'port6', 'port7', 'port8', 'get', 'set', 'write', 'read', 'ms'];
    if (stemWords.includes(lowerToken)) return 'keyword-stem';

    // Numbers
    if (/^-?\d+$/.test(token) || /^0x[0-9a-fA-F]+$/.test(token)) return 'number';

    // Comments
    if (token === '(' || token === ')' || token === '\\') return 'comment';

    return 'text';
};

export const formatForth = (inputCode: string) => {
    if (!inputCode) return '';
    let formatted = inputCode.replace(/\s+/g, ' ').trim();
    formatted = formatted
        .replace(/: /g, '\n: ')
        .replace(/ ;/g, '\n;')
        .replace(/; /g, ';\n\n');

    formatted = formatted
        .replace(/ begin /gi, '\n  begin\n    ')
        .replace(/ again /gi, '\n  again')
        .replace(/ until /gi, '\n  until')
        .replace(/ repeat /gi, '\n  repeat')
        .replace(/ while /gi, '\n    while')
        .replace(/ KEY\? /g, '\n    KEY? ')
        .replace(/ ms /g, ' ms\n    ');

    return formatted.replace(/\n\s+\n/g, '\n').trim();
};

export const highlightForth = (code: string) => {
    return code.split(/(\s+)/).map(token => ({
        token,
        type: getTokenType(token)
    }));
};

export const getTokenStyle = (type: TokenType): Record<string, string> => {
    const styles: Record<TokenType, Record<string, string>> = {
        'keyword-def': { color: '#995ba5', fontWeight: '500' },
        'keyword-control': { color: '#5b67a5', fontWeight: '500' },
        'keyword-stack': { color: '#e06c75' },
        'keyword-logic': { color: '#56b6c2' },
        'keyword-stem': { color: '#98c379', fontWeight: '500' },
        'number': { color: '#d19a66' },
        'comment': { color: '#abb2bf', fontStyle: 'italic' },
        'text': {},
        'whitespace': {},
    };
    return styles[type] || {};
};

export const getTokenStyleString = (type: TokenType): string => {
    const styleObj = getTokenStyle(type);
    return Object.entries(styleObj)
        .map(([key, value]) => `${key.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}: ${value}`)
        .join('; ');
};

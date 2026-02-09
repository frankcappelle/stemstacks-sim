import React from 'react';

import { getTokenStyle, highlightForth, type TokenType } from '../../../utils/forthHighlighter';

interface ForthHighlighterProps {
	code: string;
}

export const ForthHighlighter = ({ code }: ForthHighlighterProps) => {
	const tokens = highlightForth(code);

	return (
		<code className="forth-code">
			{tokens.map((t: { token: string; type: TokenType }, i: number) => {
				const style = getTokenStyle(t.type);
				if (t.type === 'whitespace') return <React.Fragment key={i}>{t.token}</React.Fragment>;
				return (
					<span key={i} style={style}>
						{t.token}
					</span>
				);
			})}
		</code>
	);
};

module.exports = {
  meta: {
    type: 'layout',
    docs: {
      description: 'Ensure members of a class are separated by a blank line based on access modifiers and readonly',
      category: 'Stylistic Issues',
      recommended: false,
    },
    messages: {
      missingBlankLine: `Members of different groups ({{prevGroup}} and {{currGroup}}) should be separated by a blank line.`,
    },
    fixable: 'whitespace'
  },
  create(context) {
    return {
      ClassBody(node) {
        const members = node.body;

        const getMemberGroup = (member) => {
          const accessModifier = member.accessibility || 'public';
          const isReadonly = member.readonly ? 'readonly' : '';
          return `${accessModifier} ${isReadonly}`.trim();
        };

        const sourceCode = context.getSourceCode();

        for (let i = 1; i < members.length; i++) {
          const prevMember = members[i - 1];
          const currMember = members[i];

          const prevGroup = getMemberGroup(prevMember);
          const currGroup = getMemberGroup(currMember);

          const linesBetween = currMember.loc.start.line - prevMember.loc.end.line;

          if (prevGroup !== currGroup && linesBetween < 2) {
            context.report({
              node: currMember,
              messageId: 'missingBlankLine',
              data: {
                prevGroup: prevGroup,
                currGroup: currGroup
              },
              fix: (fixer) => {
                const insertText = '\n';
                return fixer.insertTextBefore(currMember, insertText);
              },
            });
          }
        }
      },
    };
  },
};

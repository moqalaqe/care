module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Ensure private methods have an explicit return type',
      category: 'Best Practices',
      recommended: false,
    },
    messages: {
      missingReturnType: `Private method "{{ methodName }}" must have an explicit return type.`,
    },
  },
  create(context) {
    return {
      MethodDefinition(node) {
        if (node.kind === 'get' || node.kind === 'set') {
          return;
        }
        if (node.accessibility === 'private' && node.parent.type === 'ClassBody' && !node.value.returnType) {
          context.report({
            node,
            messageId: 'missingReturnType',
            data: {
              methodName: node.key.name,
            },
          });
        }
      },

      PropertyDefinition(node) {
        if (
          node.accessibility === 'private' &&
          node.value &&
          node.value.type === 'ArrowFunctionExpression' &&
          !node.value.returnType
        ) {
          context.report({
            node,
            messageId: 'missingReturnType',
            data: {
              methodName: node.key.name,
            },
          });
        }
      },
    };
  },
};

module.exports = {
	meta: {
		type: "suggestion",
		docs: {
			description: "Component members ordering",
		},
    messages: {
      incorrectOrder:
        "Class members are not in the correct order. You can see the rule in CONTRIBUTION.md. Chapter 'Member ordering'",
    }
	},
  create(context) {
    const groupOrder = [
      'input',
      'output',
      'viewChild',
      'viewChildren',
      'contentChild',
      'contentChildren',
      'hostBinding',
      'hostListener',
      'inject',
      'variable',
      'getter',
      'setter',
      'constructor',
      'method',
    ];

    const accessOrder = {
      'public readonly': 1,
      public: 2,
      'private readonly': 3,
      private: 4,
    };

    const getAccessModifier = (member) => {
      const modifiers = [];
      if (member.readonly) modifiers.push('readonly');
      if (member.accessibility) modifiers.unshift(member.accessibility);
      return modifiers.join(' ');
    };

    const isInject = (member) =>
      member.value && member.value.type === 'CallExpression' && member.value.callee.name === 'inject';

    const hasDecorator = (member, decoratorName) =>
      member.decorators &&
      member.decorators.some(
        (decorator) => decorator.expression.callee && decorator.expression.callee.name === decoratorName,
      );

    const getGroup = (member) => {
      switch (member.type) {
        case 'PropertyDefinition': {
          if (hasDecorator(member, 'Input')) return 'input';
          if (hasDecorator(member, 'Output')) return 'output';
          if (hasDecorator(member, 'HostBinding')) return 'hostBinding';
          if (hasDecorator(member, 'ContentChild')) return 'contentChild';
          if (hasDecorator(member, 'ContentChildren')) return 'contentChildren';
          if (hasDecorator(member, 'ViewChild')) return 'viewChild';
          if (hasDecorator(member, 'ViewChildren')) return 'viewChildren';
          if (hasDecorator(member, 'HostListener')) return 'hostListener';
          if (isInject(member)) return 'inject';
          return 'variable';
        }
        case ('MethodDefinition'): {
          if (member.kind === 'constructor') return 'constructor';
          if (member.kind === 'get') return 'getter';
          if (member.kind === 'set') return 'setter';
          return 'method';
        }
        default: return 'method';
      }
    };

    return {
      ClassDeclaration(node) {
        const className = node.id.name;
        const classMembers = node.body.body;

        const sortedMembers = [...classMembers].sort((a, b) => {
          const groupA = groupOrder.indexOf(getGroup(a));
          const groupB = groupOrder.indexOf(getGroup(b));

          if (groupA !== groupB) {
            return groupA - groupB;
          }

          const accessA = accessOrder[getAccessModifier(a)] || 99;
          const accessB = accessOrder[getAccessModifier(b)] || 99;
          return accessA - accessB;
        });

        for (let i = 0; i < classMembers.length; i++) {
          if (classMembers[i] !== sortedMembers[i]) {
            console.log(`Expected order for ${className}: ${sortedMembers.map((m) => m.key.name).join(', ')}`);
            context.report({
              node: classMembers[i],
              messageId: 'incorrectOrder',
            });
            break;
          }
        }
      },
    };
  },
};

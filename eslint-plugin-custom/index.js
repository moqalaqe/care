const classMemberOrdering = require("./rules/class-member-ordering.js");
const classMemberSpacing = require("./rules/class-member-spacing.js");
const requireReturnTypeForPrivateMethods = require('./rules/require-return-type-for-private-methods.js');

module.exports = { 
  rules: { 
    'class-member-ordering': classMemberOrdering,
    'class-member-spacing': classMemberSpacing,
    'require-return-type-for-private-methods': requireReturnTypeForPrivateMethods
  } 
};

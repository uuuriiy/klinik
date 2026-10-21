// Local ESLint plugin that enforces the project's conditional-rendering convention:
//
//   {condition && <X />}          ✅  (condition must be a boolean)
//   {condition ? <X /> : null}    ❌  → auto-fixed to `condition && <X />`
//   {count && <X />}              ❌  number/string would render "0" / "" → use `count > 0 && …`
//
// Both rules are type-aware (they need `parserOptions.projectService`).
import ts from "typescript"

const isNullish = (node) =>
  (node.type === "Literal" && node.value === null) ||
  (node.type === "Identifier" && node.name === "undefined")

// Rendered JSX children only — attribute values (`aria-current={a ? "page" : undefined}`)
// legitimately need `undefined`, and `&&` there would pass `false` to the DOM.
const isRenderedChild = (node) =>
  node.parent.type === "JSXExpressionContainer" && node.parent.parent.type !== "JSXAttribute"

function isBooleanType(type) {
  if (type.isUnion()) return type.types.every(isBooleanType)
  return (type.flags & (ts.TypeFlags.BooleanLike | ts.TypeFlags.Never)) !== 0
}

function getTypeChecker(context) {
  const services = context.sourceCode.parserServices
  if (!services?.program) {
    throw new Error(
      "conditional-rendering rules require typed linting (parserOptions.projectService)",
    )
  }
  return services
}

/** Wraps the source in parens when it is not a simple expression. */
function needsParens(node) {
  return ![
    "Identifier",
    "MemberExpression",
    "CallExpression",
    "UnaryExpression",
    "ChainExpression",
  ].includes(node.type)
}

const noTernaryNull = {
  meta: {
    type: "suggestion",
    fixable: "code",
    docs: { description: "Use `condition && <X />` instead of `condition ? <X /> : null` in JSX" },
    messages: {
      useAnd: "Use `condition && <X />` instead of a ternary with `null`.",
    },
    schema: [],
  },
  create(context) {
    const services = getTypeChecker(context)
    const source = context.sourceCode

    return {
      ConditionalExpression(node) {
        if (!isRenderedChild(node)) return

        const nullInAlternate = isNullish(node.alternate)
        const nullInConsequent = isNullish(node.consequent)
        if (!nullInAlternate && !nullInConsequent) return

        context.report({
          node,
          messageId: "useAnd",
          fix(fixer) {
            const rendered = nullInAlternate ? node.consequent : node.alternate
            const testText = source.getText(node.test)
            const wrapped = needsParens(node.test) ? `(${testText})` : testText

            let condition
            if (nullInConsequent) {
              condition = `!${wrapped}`
            } else {
              const isBoolean = isBooleanType(services.getTypeAtLocation(node.test))
              condition = isBoolean ? testText : `!!${wrapped}`
            }

            return fixer.replaceText(node, `${condition} && ${source.getText(rendered)}`)
          },
        })
      },
    }
  },
}

const booleanAndCondition = {
  meta: {
    type: "problem",
    fixable: "code",
    docs: {
      description: 'The left side of `&&` in JSX must be a boolean, so `0` / `""` never render',
    },
    messages: {
      notBoolean:
        'Condition is `{{type}}`, not boolean — it can render `0` or `""`. Use a comparison (`items.length > 0`) or `!!value`.',
    },
    schema: [],
  },
  create(context) {
    const services = getTypeChecker(context)
    const checker = services.program.getTypeChecker()
    const source = context.sourceCode

    function check(node) {
      if (node.operator !== "&&") return

      const type = services.getTypeAtLocation(node.left)
      if (isBooleanType(type)) return

      context.report({
        node: node.left,
        messageId: "notBoolean",
        data: { type: checker.typeToString(type) },
        fix(fixer) {
          const text = source.getText(node.left)
          return fixer.replaceText(node.left, needsParens(node.left) ? `!!(${text})` : `!!${text}`)
        },
      })
    }

    // For chains (`a && b && <X />`) the left side is `a && b`, whose type keeps
    // any non-boolean falsy member of `a`, so one check covers every operand.
    return {
      "JSXExpressionContainer > LogicalExpression"(node) {
        if (isRenderedChild(node)) check(node)
      },
    }
  },
}

export const conditionalRendering = {
  meta: { name: "conditional-rendering" },
  rules: {
    "no-ternary-null": noTernaryNull,
    "boolean-and-condition": booleanAndCondition,
  },
}

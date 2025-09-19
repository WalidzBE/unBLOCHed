# 📚 Documentation Generation Setup

This project uses **TypeDoc** with JSDoc-style comments to automatically generate documentation from your TypeScript and Svelte components. We also provide JSDoc for comparison, though TypeDoc is recommended for TypeScript projects.

## 🚀 Quick Start

### 1. Set Up Git Hooks (Recommended)
```bash
./setup-hooks.sh
```

This configures automatic documentation generation on every commit when relevant files change.

### 2. Manual Documentation Generation
```bash
# Generate documentation
npm run docs:generate

# Generate and serve locally
npm run docs:build
npm run docs:serve
```

## 📖 Available Scripts

### TypeDoc (Recommended)
| Script | Description |
|--------|-------------|
| `npm run docs:generate` | Generate TypeDoc documentation in `./docs` folder |
| `npm run docs:watch` | Watch for changes and regenerate docs automatically |
| `npm run docs:serve` | Serve documentation locally on http://localhost:8080 |
| `npm run docs:build` | Generate docs with success message |

### JSDoc (Comparison/Demo)
| Script | Description |
|--------|-------------|
| `npm run jsdoc:demo` | Generate JSDoc comparison demo in `./docs-jsdoc` folder |
| `npm run jsdoc:serve` | Serve JSDoc demo on http://localhost:8081 |
| `npm run jsdoc:build` | Generate JSDoc demo with message |

### Both Systems
| Script | Description |
|--------|-------------|
| `npm run docs:both` | Generate both TypeDoc and JSDoc demo |
| `npm run docs:serve-both` | Serve both on different ports (8080 & 8081) |

## 🏆 TypeDoc vs JSDoc

### Why TypeDoc is Recommended

✅ **TypeDoc Advantages:**
- Native TypeScript support (no transpilation needed)
- Automatic type extraction from TypeScript code
- JSDoc comment compatibility (`@param`, `@returns`, etc.)
- Better output for complex types like `ComplexMat2x2`
- Handles Svelte TypeScript components properly

❌ **JSDoc Limitations Found:**
- Cannot parse TypeScript syntax directly
- Requires complex Babel setup for TypeScript
- Missing automatic type information
- More configuration and maintenance overhead

### Comparison Files
- `DOCUMENTATION_COMPARISON.md` - Detailed comparison analysis
- `docs-jsdoc/JSDoc-vs-TypeDoc.md` - Side-by-side examples

## 🔧 Configuration

### TypeDoc Configuration
The documentation is configured via `typedoc.json`:

- **Entry Points**: Currently documents TypeScript files with JSDoc
- **Output**: Markdown format in `./docs` folder
- **Theme**: Clean markdown theme optimized for GitHub

### Monitored Files
Documentation automatically updates when these files change:
- `src/lib/components/custom-ui/Buttons/buttonUtility.ts`
- `src/lib/components/tutorial/tutorialUtils.ts`
- `src/lib/components/Model.svelte.ts`
- `src/lib/components/BlochHistory.svelte.ts`

## ✍️ Writing JSDoc Comments

### For Functions
```typescript
/**
 * Brief description of what the function does
 * @param {Type} paramName - Description of the parameter
 * @returns {Type} Description of return value
 */
function myFunction(paramName: Type): Type {
    // implementation
}
```

### For Interfaces
```typescript
/**
 * Description of the interface purpose
 * @interface InterfaceName
 */
interface InterfaceName {
    /** Description of property */
    propertyName: Type;
}
```

### For Svelte Components
For Svelte components, document the Props interface:
```typescript
/**
 * Properties interface for the Component
 * @interface Props
 */
interface Props {
    /** Description of prop */
    propName: Type;
}
```

## 🔄 Automated Updates

### Git Hooks
When you commit changes to documented files:

1. **Pre-commit hook** automatically:
   - Detects changes in documented files
   - Generates updated documentation
   - Stages documentation changes

2. **Post-commit hook** notifies you about documentation updates

### GitHub Actions (CI/CD)
The `.github/workflows/docs.yml` workflow:

- Runs on pushes to `main` and `jsdocs` branches
- Generates documentation automatically
- Deploys to GitHub Pages (if configured)
- Uploads documentation as artifacts

## 📁 Output Structure

```
docs/
├── README.md                          # Main documentation index
├── modules.md                         # Module overview
├── custom-ui/
│   └── Buttons/
│       └── buttonUtility/
│           ├── README.md
│           └── functions/
│               └── flashCanvas.md     # Function documentation
├── tutorial/
│   └── tutorialUtils/
│       ├── README.md
│       └── interfaces/
│           └── TutorialPageProps.md   # Interface documentation
└── [other modules]/
```

## 🚨 Troubleshooting

### Documentation Not Generating
1. Check that JSDoc comments are properly formatted
2. Ensure files are in the `entryPoints` list in `typedoc.json`
3. Run `npm run docs:generate` manually to see error messages

### Git Hooks Not Working
1. Ensure hooks are executable: `chmod +x .githooks/*`
2. Verify Git configuration: `git config core.hooksPath`
3. Re-run setup: `./setup-hooks.sh`

### Missing Dependencies
```bash
pnpm install typedoc typedoc-plugin-markdown
```

## 🎯 Best Practices

1. **Write Clear Descriptions**: Make JSDoc comments helpful for other developers
2. **Document Parameters**: Always include `@param` for function parameters
3. **Specify Return Types**: Use `@returns` to describe what functions return
4. **Update Regularly**: Documentation auto-updates, but review generated docs periodically
5. **Test Locally**: Use `npm run docs:serve` to preview documentation before committing

## 🔗 Integration

### Adding New Files to Documentation
To document new TypeScript files, add them to `typedoc.json`:

```json
{
  "entryPoints": [
    "src/lib/components/custom-ui/Buttons/buttonUtility.ts",
    "src/lib/components/tutorial/tutorialUtils.ts",
    "src/lib/components/your-new-file.ts"
  ]
}
```

### Viewing Documentation
- **Locally**: `npm run docs:serve` then visit http://localhost:8080
- **GitHub Pages**: Available at your repository's GitHub Pages URL (if configured)
- **Files**: Browse `./docs/README.md` directly

## 📈 Benefits

✅ **Automatic Updates**: No manual documentation maintenance  
✅ **Always Current**: Documentation updates with every relevant commit  
✅ **Type Safety**: Leverages TypeScript for accurate API documentation  
✅ **Easy Navigation**: Clean markdown output with cross-references  
✅ **CI/CD Ready**: GitHub Actions workflow included  
✅ **Local Development**: Watch mode for rapid iteration  

---

*Generated documentation helps maintain code quality and improves developer experience!* 🎉
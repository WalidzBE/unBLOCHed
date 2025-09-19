# 📚 Documentation System: TypeDoc with JSDoc-style Comments

This document explains the documentation approach used in the unBLOCHed quantum simulator project.

## 🏆 **Current System: TypeDoc with JSDoc-style Comments**

The project uses TypeDoc as the documentation generator with JSDoc-style comment syntax for optimal TypeScript documentation.

### ✅ **TypeDoc Benefits**

- **Native TypeScript Support**: Understands TypeScript syntax, interfaces, generics, and type annotations
- **JSDoc Comment Compatibility**: Supports `@param`, `@returns`, `@class`, `@interface` tags
- **Automatic Type Inference**: Generates documentation from TypeScript types without manual annotation
- **Markdown Output**: Generates clean, navigable markdown documentation
- **Modern Tooling**: Active development with excellent IDE integration

## 📝 **Documentation Standards**

### JSDoc Comment Syntax
All functions, classes, and interfaces should include comprehensive JSDoc comments:

```typescript
/**
 * Represents a quantum density matrix with Bloch sphere representation.
 * @class DensityMatrix
 * @extends FancyMatrix
 */
export class DensityMatrix extends FancyMatrix {
    /**
     * Applies a quantum gate to this density matrix.
     * @param {GateMatrix} GM - The quantum gate to apply
     * @returns {DensityMatrix} The resulting density matrix after gate application
     */
    apply_gate(GM: GateMatrix): DensityMatrix {
        // Implementation
    }
}
```

### Component Documentation
Svelte components should document their props interface:

```typescript
/**
 * Props interface for the BlochSphere component
 * @interface Props
 */
interface Props {
    /** The quantum density matrix to visualize */
    densityMatrix: DensityMatrix;
    /** Whether to show coordinate axes */
    showAxes?: boolean;
}
```

## 🛠 **Available Scripts**

- `npm run docs:generate` - Generate TypeDoc documentation
- `npm run docs:watch` - Watch for changes and regenerate documentation
- `npm run docs:serve` - Serve documentation locally on port 8080
- `npm run docs:build` - Build documentation with confirmation message

## 📁 **Documentation Structure**

```
docs/                    # Generated TypeDoc documentation
├── README.md           # Main documentation entry point
├── classes/            # Class documentation
├── interfaces/         # Interface documentation
└── modules/            # Module documentation

typedoc.json            # TypeDoc configuration
.github/workflows/docs.yml  # Automated documentation deployment
```

## 🔄 **Automated Documentation**

Documentation is automatically generated and deployed via:
- Git hooks (pre-commit) for local development
- GitHub Actions for deployment to GitHub Pages
- Continuous integration ensures documentation stays current

## 📋 **Best Practices**

1. **Comprehensive Comments**: Document all public APIs with purpose, parameters, and return values
2. **Quantum-Specific Context**: Include physics explanations for quantum mechanics operations
3. **Example Usage**: Provide code examples for complex functions
4. **Type Safety**: Leverage TypeScript types for automatic documentation generation
5. **Consistent Style**: Follow JSDoc conventions for all documentation comments

This approach provides excellent documentation for our TypeScript-based quantum simulator while maintaining simplicity and developer productivity.
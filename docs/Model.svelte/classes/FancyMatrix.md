[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [Model.svelte](../README.md) / FancyMatrix

# Class: FancyMatrix

Defined in: [Model.svelte.ts:153](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L153)

Base class that manages both mathematical and LaTeX aspects of a 2x2 matrix.
Provides bidirectional synchronization between LaTeX input and mathematical computations.
This class is designed to work seamlessly with DynamicMatrix.svelte for interactive matrix editing.

 FancyMatrix

## Example

```ts
// Create a parameterized rotation matrix
const rotMatrix = new FancyMatrix(
  [['\\cos(\\theta)', '-\\sin(\\theta)'], ['\\sin(\\theta)', '\\cos(\\theta)']],
  '1',
  'R',
  [new MatrixParam('theta', '\\pi/4', '\\theta', true)]
);
```

## Extended by

- [`DensityMatrix`](DensityMatrix.md)
- [`GateMatrix`](GateMatrix.md)

## Constructors

### Constructor

> **new FancyMatrix**(`latexMat`, `latexMult`, `label`, `parameters`, `mat?`): `FancyMatrix`

Defined in: [Model.svelte.ts:181](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L181)

Creates a new FancyMatrix instance

#### Parameters

##### latexMat

`string`[][]

2x2 array of LaTeX expressions for matrix elements

##### latexMult

`string`

LaTeX expression for the matrix multiplier

##### label

`string`

Display label for the matrix

##### parameters

[`MatrixParam`](MatrixParam.md)[] = `[]`

Array of parameters used in the matrix expressions

##### mat?

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

Optional pre-computed matrix values (used for cloning)

#### Returns

`FancyMatrix`

## Properties

### isConsistent

> **isConsistent**: `boolean`

Defined in: [Model.svelte.ts:167](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L167)

Whether the matrix is consistent with its display representation

***

### userMessage

> **userMessage**: `string`

Defined in: [Model.svelte.ts:169](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L169)

User-facing message about matrix status or errors

***

### ce

> **ce**: `ComputeEngine`

Defined in: [Model.svelte.ts:171](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L171)

ComputeEngine instance for LaTeX expression evaluation

## Accessors

### mat

#### Get Signature

> **get** **mat**(): [`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

Defined in: [Model.svelte.ts:403](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L403)

Gets the mathematical matrix representation

##### Returns

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The current complex matrix

***

### latexMat

#### Get Signature

> **get** **latexMat**(): `string`[][]

Defined in: [Model.svelte.ts:411](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L411)

Gets the LaTeX matrix representation

##### Returns

`string`[][]

The LaTeX expressions for matrix elements

***

### latexMult

#### Get Signature

> **get** **latexMult**(): `string`

Defined in: [Model.svelte.ts:419](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L419)

Gets the LaTeX multiplier

##### Returns

`string`

The LaTeX expression for the multiplier

***

### parameterArray

#### Get Signature

> **get** **parameterArray**(): [`MatrixParam`](MatrixParam.md)[]

Defined in: [Model.svelte.ts:427](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L427)

Gets the array of parameters used in this matrix

##### Returns

[`MatrixParam`](MatrixParam.md)[]

Array of matrix parameters

***

### label

#### Get Signature

> **get** **label**(): `string`

Defined in: [Model.svelte.ts:435](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L435)

Gets the matrix label

##### Returns

`string`

The matrix label

#### Set Signature

> **set** **label**(`val`): `void`

Defined in: [Model.svelte.ts:443](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L443)

Sets the matrix label

##### Parameters

###### val

`string`

New label for the matrix

##### Returns

`void`

***

### labelWParams

#### Get Signature

> **get** **labelWParams**(): `string`

Defined in: [Model.svelte.ts:451](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L451)

Gets the matrix label with parameters

##### Returns

`string`

The label including parameter information

## Methods

### setMatrixValue()

> **setMatrixValue**(`newMat`): `MatrixValidity`

Defined in: [Model.svelte.ts:260](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L260)

Updates the matrix with new values if the matrix is valid

#### Parameters

##### newMat

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The new matrix values to set

#### Returns

`MatrixValidity`

Validation result indicating success or failure

***

### setValue()

> **setValue**(`value`, `i`, `j`): `MatrixValidity`

Defined in: [Model.svelte.ts:289](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L289)

Updates a single matrix element and reflects the change in LaTeX representation

#### Parameters

##### value

`Complex`

The new complex value for the element

##### i

`number`

Row index (0 or 1)

##### j

`number`

Column index (0 or 1)

#### Returns

`MatrixValidity`

Validation result indicating success or failure

***

### setMatrixFromLatex()

> **setMatrixFromLatex**(`newLatexMat`, `mult`): `MatrixValidity`

Defined in: [Model.svelte.ts:303](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L303)

Updates the matrix from LaTeX expressions

#### Parameters

##### newLatexMat

`string`[][]

2x2 array of LaTeX expressions

##### mult

`string`

LaTeX expression for the multiplier

#### Returns

`MatrixValidity`

Validation result indicating success or failure

***

### generateMatrixFromLatex()

> **generateMatrixFromLatex**(`newLatexMat`, `mult`): [`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

Defined in: [Model.svelte.ts:333](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L333)

Generates a mathematical matrix from LaTeX expressions and multiplier

#### Parameters

##### newLatexMat

`string`[][]

2x2 array of LaTeX expressions for matrix elements

##### mult

`string`

LaTeX expression for the multiplier

#### Returns

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The computed complex matrix

***

### validateMatrix()

> **validateMatrix**(`newMat`): `MatrixValidity`

Defined in: [Model.svelte.ts:364](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L364)

Validates a complex matrix to ensure all elements are valid

#### Parameters

##### newMat

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The matrix to validate

#### Returns

`MatrixValidity`

Validation result with error message if invalid

***

### setParameterLatex()

> **setParameterLatex**(`paramName`, `latexValue`): `MatrixValidity`

Defined in: [Model.svelte.ts:387](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L387)

Updates a parameter's LaTeX value and regenerates the matrix

#### Parameters

##### paramName

`string`

Name of the parameter to update

##### latexValue

`string`

New LaTeX value for the parameter

#### Returns

`MatrixValidity`

Validation result after updating the parameter

***

### clone()

> **clone**(): `this`

Defined in: [Model.svelte.ts:467](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L467)

Creates a deep copy of this matrix

#### Returns

`this`

A new instance of the same class with identical values

***

### copy()

> **copy**(`FM`): `void`

Defined in: [Model.svelte.ts:480](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L480)

Copies values from another FancyMatrix instance into this one

#### Parameters

##### FM

`this`

The matrix to copy values from

#### Returns

`void`

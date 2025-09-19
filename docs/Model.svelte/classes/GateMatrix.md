[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [Model.svelte](../README.md) / GateMatrix

# Class: GateMatrix

Defined in: [Model.svelte.ts:861](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L861)

Represents a quantum gate matrix that can be applied to quantum states.
Extends FancyMatrix to provide quantum gate-specific functionality including
unitarity validation and rotation analysis for Bloch sphere visualization.

A valid quantum gate must be unitary: U†U = UU† = I
This ensures that quantum operations preserve probability and are reversible.

 GateMatrix

## Example

```ts
// Create a Pauli-X gate (bit flip)
const pauliX = new GateMatrix([['0', '1'], ['1', '0']], '1', 'X');
// Create a Hadamard gate
const hadamard = new GateMatrix([['1', '1'], ['1', '-1']], '1/\\sqrt{2}', 'H');
// Create a parameterized rotation gate
const rotZ = new GateMatrix([['e^{-i\\theta/2}', '0'], ['0', 'e^{i\\theta/2}']], '1', 'R_z', 
  [new MatrixParam('theta', '\\pi/4', '\\theta', true)]);
```

## Extends

- [`FancyMatrix`](FancyMatrix.md)

## Constructors

### Constructor

> **new GateMatrix**(`latexMat`, `latexMult`, `label`, `params`, `mat?`): `GateMatrix`

Defined in: [Model.svelte.ts:870](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L870)

Creates a new GateMatrix instance

#### Parameters

##### latexMat

`string`[][]

2x2 array of LaTeX expressions for matrix elements

##### latexMult

`string`

LaTeX expression for the matrix multiplier

##### label

`string`

Display label for the gate

##### params

[`MatrixParam`](MatrixParam.md)[] = `[]`

Array of parameters used in the gate expressions

##### mat?

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

Optional pre-computed matrix values

#### Returns

`GateMatrix`

#### Overrides

[`FancyMatrix`](FancyMatrix.md).[`constructor`](FancyMatrix.md#constructor)

## Properties

### isConsistent

> **isConsistent**: `boolean`

Defined in: [Model.svelte.ts:167](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L167)

Whether the matrix is consistent with its display representation

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`isConsistent`](FancyMatrix.md#isconsistent)

***

### userMessage

> **userMessage**: `string`

Defined in: [Model.svelte.ts:169](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L169)

User-facing message about matrix status or errors

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`userMessage`](FancyMatrix.md#usermessage)

***

### ce

> **ce**: `ComputeEngine`

Defined in: [Model.svelte.ts:171](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L171)

ComputeEngine instance for LaTeX expression evaluation

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`ce`](FancyMatrix.md#ce)

## Accessors

### mat

#### Get Signature

> **get** **mat**(): [`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

Defined in: [Model.svelte.ts:403](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L403)

Gets the mathematical matrix representation

##### Returns

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The current complex matrix

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`mat`](FancyMatrix.md#mat)

***

### latexMat

#### Get Signature

> **get** **latexMat**(): `string`[][]

Defined in: [Model.svelte.ts:411](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L411)

Gets the LaTeX matrix representation

##### Returns

`string`[][]

The LaTeX expressions for matrix elements

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`latexMat`](FancyMatrix.md#latexmat)

***

### latexMult

#### Get Signature

> **get** **latexMult**(): `string`

Defined in: [Model.svelte.ts:419](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L419)

Gets the LaTeX multiplier

##### Returns

`string`

The LaTeX expression for the multiplier

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`latexMult`](FancyMatrix.md#latexmult)

***

### parameterArray

#### Get Signature

> **get** **parameterArray**(): [`MatrixParam`](MatrixParam.md)[]

Defined in: [Model.svelte.ts:427](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L427)

Gets the array of parameters used in this matrix

##### Returns

[`MatrixParam`](MatrixParam.md)[]

Array of matrix parameters

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`parameterArray`](FancyMatrix.md#parameterarray)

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`label`](FancyMatrix.md#label)

***

### labelWParams

#### Get Signature

> **get** **labelWParams**(): `string`

Defined in: [Model.svelte.ts:451](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L451)

Gets the matrix label with parameters

##### Returns

`string`

The label including parameter information

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`labelWParams`](FancyMatrix.md#labelwparams)

***

### rotationAngle

#### Get Signature

> **get** **rotationAngle**(): `number`

Defined in: [Model.svelte.ts:909](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L909)

Computes the rotation angle of this quantum gate on the Bloch sphere.
Any single-qubit unitary can be represented as a rotation by angle θ around some axis.

##### Returns

`number`

The rotation angle in radians

***

### rotationAxis

#### Get Signature

> **get** **rotationAxis**(): \[`number`, `number`, `number`\]

Defined in: [Model.svelte.ts:926](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L926)

Computes the rotation axis of this quantum gate on the Bloch sphere.
Returns the normalized axis vector around which the gate performs rotation.

##### See

[https://quantumcomputing.stackexchange.com/a/16538](https://quantumcomputing.stackexchange.com/a/16538)

##### Returns

\[`number`, `number`, `number`\]

The rotation axis [x, y, z] or null if no rotation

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`setMatrixValue`](FancyMatrix.md#setmatrixvalue)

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`setValue`](FancyMatrix.md#setvalue)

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`setMatrixFromLatex`](FancyMatrix.md#setmatrixfromlatex)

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`generateMatrixFromLatex`](FancyMatrix.md#generatematrixfromlatex)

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`setParameterLatex`](FancyMatrix.md#setparameterlatex)

***

### clone()

> **clone**(): `this`

Defined in: [Model.svelte.ts:467](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L467)

Creates a deep copy of this matrix

#### Returns

`this`

A new instance of the same class with identical values

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`clone`](FancyMatrix.md#clone)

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

#### Inherited from

[`FancyMatrix`](FancyMatrix.md).[`copy`](FancyMatrix.md#copy)

***

### validateMatrix()

> **validateMatrix**(`newMat`): `MatrixValidity`

Defined in: [Model.svelte.ts:891](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L891)

Validates that a matrix represents a valid quantum gate.
A valid quantum gate must be unitary: U†U = I
"Amazingly, this unitarity constraint is the only constraint on quantum gates.
Any unitary matrix specifies a valid quantum gate!" - Nielsen & Chuang

#### Parameters

##### newMat

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The matrix to validate

#### Returns

`MatrixValidity`

Validation result with detailed error messages

#### See

Nielsen & Chuang, "Quantum Computation and Quantum Information", page 18

#### Overrides

[`FancyMatrix`](FancyMatrix.md).[`validateMatrix`](FancyMatrix.md#validatematrix)

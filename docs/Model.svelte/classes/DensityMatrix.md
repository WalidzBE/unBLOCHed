[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [Model.svelte](../README.md) / DensityMatrix

# Class: DensityMatrix

Defined in: [Model.svelte.ts:510](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L510)

Represents a quantum density matrix with Bloch sphere representation.
Extends FancyMatrix to provide quantum-specific functionality including
conversion to Bloch sphere coordinates and quantum state operations.

A density matrix ρ represents a quantum state and must satisfy:
- ρ† = ρ (Hermitian)
- Tr(ρ) = 1 (unit trace)
- ρ ≥ 0 (positive semidefinite)

 DensityMatrix

## Example

```ts
// Create a |0⟩ state
const groundState = new DensityMatrix([['1', '0'], ['0', '0']], '1', 'ρ');
// Create a |+⟩ state (superposition)
const plusState = new DensityMatrix([['1/2', '1/2'], ['1/2', '1/2']], '1', 'ρ');
```

## Extends

- [`FancyMatrix`](FancyMatrix.md)

## Extended by

- [`FakeDensityMatrix`](FakeDensityMatrix.md)

## Constructors

### Constructor

> **new DensityMatrix**(`latexMat`, `latexMult`, `label`, `params`, `mat?`): `DensityMatrix`

Defined in: [Model.svelte.ts:532](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L532)

Creates a new DensityMatrix instance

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

##### params

[`MatrixParam`](MatrixParam.md)[] = `[]`

Array of parameters used in the matrix expressions

##### mat?

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

Optional pre-computed matrix values

#### Returns

`DensityMatrix`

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

### blochV

#### Get Signature

> **get** **blochV**(): \[`number`, `number`, `number`\]

Defined in: [Model.svelte.ts:565](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L565)

Computes the Bloch vector representation of this density matrix.
The Bloch vector (x,y,z) represents the quantum state on the Bloch sphere.
For a pure state |ψ⟩ = α|0⟩ + β|1⟩, the Bloch vector components are:
- x = 2*Re(α*β*)
- y = 2*Im(α*β*) 
- z = |α|² - |β|²

##### See

[https://faculty.csbsju.edu/frioux/q-intro/BlochVectorEntropy.pdf](https://faculty.csbsju.edu/frioux/q-intro/BlochVectorEntropy.pdf)

##### Returns

\[`number`, `number`, `number`\]

The Bloch vector [x, y, z] coordinates

***

### phi

#### Get Signature

> **get** **phi**(): `number`

Defined in: [Model.svelte.ts:586](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L586)

Computes the azimuthal angle φ of the Bloch vector

##### Returns

`number`

The phi angle in radians [0, 2π)

***

### a

#### Get Signature

> **get** **a**(): `Complex`

Defined in: [Model.svelte.ts:675](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L675)

Gets the (0,0) element of the density matrix

##### Returns

`Complex`

The upper-left matrix element

***

### b

#### Get Signature

> **get** **b**(): `Complex`

Defined in: [Model.svelte.ts:683](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L683)

Gets the (1,0) element of the density matrix

##### Returns

`Complex`

The lower-left matrix element

***

### c

#### Get Signature

> **get** **c**(): `Complex`

Defined in: [Model.svelte.ts:691](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L691)

Gets the (0,1) element of the density matrix

##### Returns

`Complex`

The upper-right matrix element

***

### d

#### Get Signature

> **get** **d**(): `Complex`

Defined in: [Model.svelte.ts:699](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L699)

Gets the (1,1) element of the density matrix

##### Returns

`Complex`

The lower-right matrix element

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

### isPureState()

> **isPureState**(`matrix`): `boolean`

Defined in: [Model.svelte.ts:598](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L598)

Determines if this density matrix represents a pure quantum state.
A state is pure if Tr(ρ²) = 1, otherwise it's a mixed state.

#### Parameters

##### matrix

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md) = `null`

Optional matrix to test (defaults to this matrix)

#### Returns

`boolean`

True if the state is pure, false if mixed

#### See

Nielsen & Chuang, "Quantum Computation and Quantum Information", page 100

***

### validateMatrix()

> **validateMatrix**(`newMat`): `MatrixValidity`

Defined in: [Model.svelte.ts:620](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L620)

Validates that a matrix represents a valid quantum density matrix.
A valid density matrix must satisfy:
1. Hermitian: ρ† = ρ
2. Positive semidefinite: all eigenvalues ≥ 0
3. Unit trace: Tr(ρ) = 1

#### Parameters

##### newMat

[`ComplexMat2x2`](../type-aliases/ComplexMat2x2.md)

The matrix to validate

#### Returns

`MatrixValidity`

Validation result with detailed error messages

#### See

 - Nielsen & Chuang, Theorem 2.5
 - [https://mathworld.wolfram.com/PositiveDefiniteMatrix.html](https://mathworld.wolfram.com/PositiveDefiniteMatrix.html)

#### Overrides

[`FancyMatrix`](FancyMatrix.md).[`validateMatrix`](FancyMatrix.md#validatematrix)

***

### apply\_gate()

> **apply\_gate**(`GM`): `void`

Defined in: [Model.svelte.ts:709](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L709)

Applies a quantum gate to this density matrix.
Performs the transformation: ρ' = UρU† where U is the gate matrix.
This is the standard evolution of a quantum state under unitary operations.

#### Parameters

##### GM

[`GateMatrix`](GateMatrix.md)

The quantum gate to apply

#### Returns

`void`

***

### L()

> **L**(): `number` \| `Complex`

Defined in: [Model.svelte.ts:721](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L721)

Computes the length of the Bloch vector.
For pure states, this equals 1. For mixed states, it's less than 1.

#### Returns

`number` \| `Complex`

The magnitude of the Bloch vector

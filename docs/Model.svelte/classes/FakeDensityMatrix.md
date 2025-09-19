[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [Model.svelte](../README.md) / FakeDensityMatrix

# Class: FakeDensityMatrix

Defined in: [Model.svelte.ts:744](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L744)

A parameterized density matrix that allows direct manipulation of Bloch sphere coordinates.
This class provides an interface for controlling quantum states via spherical coordinates
(phi, theta, length) rather than matrix elements, making it ideal for interactive visualization.

The state is automatically computed from the spherical parameters:
- phi: azimuthal angle (0 to 2π)
- theta: polar angle (0 to 2π) 
- length: Bloch vector magnitude (0 to 1, where 1 = pure state, <1 = mixed state)

 FakeDensityMatrix

## Example

```ts
// Create a state on the +X axis of the Bloch sphere
const xState = new FakeDensityMatrix(0, π/2, 1);
// Create a mixed state at the north pole
const mixedZ = new FakeDensityMatrix(0, 0, 0.5);
```

## Extends

- [`DensityMatrix`](DensityMatrix.md)

## Constructors

### Constructor

> **new FakeDensityMatrix**(`phi`, `theta`, `length`): `FakeDensityMatrix`

Defined in: [Model.svelte.ts:758](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L758)

Creates a new FakeDensityMatrix with specified Bloch sphere coordinates

#### Parameters

##### phi

`number` = `0`

Azimuthal angle in radians (default: 0)

##### theta

`number` = `0`

Polar angle in radians (default: 0)

##### length

`number` = `1`

Bloch vector magnitude from 0 to 1 (default: 1)

#### Returns

`FakeDensityMatrix`

#### Overrides

[`DensityMatrix`](DensityMatrix.md).[`constructor`](DensityMatrix.md#constructor)

## Properties

### isConsistent

> **isConsistent**: `boolean`

Defined in: [Model.svelte.ts:167](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L167)

Whether the matrix is consistent with its display representation

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`isConsistent`](DensityMatrix.md#isconsistent)

***

### userMessage

> **userMessage**: `string`

Defined in: [Model.svelte.ts:169](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L169)

User-facing message about matrix status or errors

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`userMessage`](DensityMatrix.md#usermessage)

***

### ce

> **ce**: `ComputeEngine`

Defined in: [Model.svelte.ts:171](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L171)

ComputeEngine instance for LaTeX expression evaluation

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`ce`](DensityMatrix.md#ce)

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

[`DensityMatrix`](DensityMatrix.md).[`mat`](DensityMatrix.md#mat)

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

[`DensityMatrix`](DensityMatrix.md).[`latexMat`](DensityMatrix.md#latexmat)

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

[`DensityMatrix`](DensityMatrix.md).[`latexMult`](DensityMatrix.md#latexmult)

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

[`DensityMatrix`](DensityMatrix.md).[`parameterArray`](DensityMatrix.md#parameterarray)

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

[`DensityMatrix`](DensityMatrix.md).[`label`](DensityMatrix.md#label)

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

[`DensityMatrix`](DensityMatrix.md).[`labelWParams`](DensityMatrix.md#labelwparams)

***

### a

#### Get Signature

> **get** **a**(): `Complex`

Defined in: [Model.svelte.ts:675](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L675)

Gets the (0,0) element of the density matrix

##### Returns

`Complex`

The upper-left matrix element

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`a`](DensityMatrix.md#a)

***

### b

#### Get Signature

> **get** **b**(): `Complex`

Defined in: [Model.svelte.ts:683](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L683)

Gets the (1,0) element of the density matrix

##### Returns

`Complex`

The lower-left matrix element

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`b`](DensityMatrix.md#b)

***

### c

#### Get Signature

> **get** **c**(): `Complex`

Defined in: [Model.svelte.ts:691](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L691)

Gets the (0,1) element of the density matrix

##### Returns

`Complex`

The upper-right matrix element

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`c`](DensityMatrix.md#c)

***

### d

#### Get Signature

> **get** **d**(): `Complex`

Defined in: [Model.svelte.ts:699](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L699)

Gets the (1,1) element of the density matrix

##### Returns

`Complex`

The lower-right matrix element

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`d`](DensityMatrix.md#d)

***

### phi

#### Get Signature

> **get** **phi**(): `number`

Defined in: [Model.svelte.ts:779](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L779)

Gets the azimuthal angle φ

##### Returns

`number`

The phi angle in radians [0, 2π)

#### Set Signature

> **set** **phi**(`p`): `void`

Defined in: [Model.svelte.ts:787](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L787)

Sets the azimuthal angle φ and updates the matrix

##### Parameters

###### p

`number`

New phi angle in radians (automatically wrapped to [0, 2π))

##### Returns

`void`

#### Overrides

[`DensityMatrix`](DensityMatrix.md).[`phi`](DensityMatrix.md#phi)

***

### theta

#### Get Signature

> **get** **theta**(): `number`

Defined in: [Model.svelte.ts:796](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L796)

Gets the polar angle θ

##### Returns

`number`

The theta angle in radians [0, 2π)

#### Set Signature

> **set** **theta**(`t`): `void`

Defined in: [Model.svelte.ts:804](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L804)

Sets the polar angle θ and updates the matrix

##### Parameters

###### t

`number`

New theta angle in radians (automatically wrapped to [0, 2π))

##### Returns

`void`

***

### length

#### Get Signature

> **get** **length**(): `number`

Defined in: [Model.svelte.ts:813](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L813)

Gets the Bloch vector magnitude

##### Returns

`number`

The length value [0, 1]

#### Set Signature

> **set** **length**(`v`): `void`

Defined in: [Model.svelte.ts:821](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L821)

Sets the Bloch vector magnitude

##### Parameters

###### v

`number`

New length value (automatically clamped to [0, 1])

##### Returns

`void`

***

### blochV

#### Get Signature

> **get** **blochV**(): \[`number`, `number`, `number`\]

Defined in: [Model.svelte.ts:833](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L833)

Computes the Bloch vector from spherical coordinates.
Overrides the parent class method to use the direct spherical parameterization.

##### Returns

\[`number`, `number`, `number`\]

The Bloch vector [x, y, z] coordinates

#### Overrides

[`DensityMatrix`](DensityMatrix.md).[`blochV`](DensityMatrix.md#blochv)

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

[`DensityMatrix`](DensityMatrix.md).[`setMatrixValue`](DensityMatrix.md#setmatrixvalue)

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

[`DensityMatrix`](DensityMatrix.md).[`setValue`](DensityMatrix.md#setvalue)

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

[`DensityMatrix`](DensityMatrix.md).[`setMatrixFromLatex`](DensityMatrix.md#setmatrixfromlatex)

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

[`DensityMatrix`](DensityMatrix.md).[`generateMatrixFromLatex`](DensityMatrix.md#generatematrixfromlatex)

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

[`DensityMatrix`](DensityMatrix.md).[`setParameterLatex`](DensityMatrix.md#setparameterlatex)

***

### clone()

> **clone**(): `this`

Defined in: [Model.svelte.ts:467](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L467)

Creates a deep copy of this matrix

#### Returns

`this`

A new instance of the same class with identical values

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`clone`](DensityMatrix.md#clone)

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

[`DensityMatrix`](DensityMatrix.md).[`copy`](DensityMatrix.md#copy)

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

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`isPureState`](DensityMatrix.md#ispurestate)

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

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`validateMatrix`](DensityMatrix.md#validatematrix)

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

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`apply_gate`](DensityMatrix.md#apply_gate)

***

### L()

> **L**(): `number` \| `Complex`

Defined in: [Model.svelte.ts:721](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L721)

Computes the length of the Bloch vector.
For pure states, this equals 1. For mixed states, it's less than 1.

#### Returns

`number` \| `Complex`

The magnitude of the Bloch vector

#### Inherited from

[`DensityMatrix`](DensityMatrix.md).[`L`](DensityMatrix.md#l)

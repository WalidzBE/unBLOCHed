[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [Model.svelte](../README.md) / MatrixParam

# Class: MatrixParam

Defined in: [Model.svelte.ts:105](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L105)

Represents a parameter used in matrix expressions with LaTeX representation.
Parameters allow matrices to be parameterized with user-editable values like angles or coefficients.
 MatrixParam

## Example

```ts
// Create a parameter for rotation angle
const thetaParam = new MatrixParam('theta', '\\pi/4', '\\theta', true);
```

## Constructors

### Constructor

> **new MatrixParam**(`name`, `latexValue`, `latexLabel`, `userEditable`): `MatrixParam`

Defined in: [Model.svelte.ts:122](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L122)

Creates a new matrix parameter

#### Parameters

##### name

`string`

Internal name for the parameter

##### latexValue

`string`

LaTeX expression representing the parameter value

##### latexLabel

`string`

LaTeX label for display

##### userEditable

`boolean`

Whether the user can edit this parameter

#### Returns

`MatrixParam`

## Properties

### name

> **name**: `string`

Defined in: [Model.svelte.ts:107](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L107)

Internal name used for computation

***

### latexValue

> **latexValue**: `string`

Defined in: [Model.svelte.ts:109](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L109)

LaTeX expression for the parameter value

***

### latexLabel

> **latexLabel**: `string`

Defined in: [Model.svelte.ts:111](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L111)

LaTeX label for display purposes

***

### userEditable

> **userEditable**: `boolean`

Defined in: [Model.svelte.ts:113](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L113)

Whether this parameter can be edited by the user

## Methods

### clone()

> **clone**(): `MatrixParam`

Defined in: [Model.svelte.ts:133](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L133)

Creates a deep copy of this parameter

#### Returns

`MatrixParam`

A new MatrixParam instance with the same values

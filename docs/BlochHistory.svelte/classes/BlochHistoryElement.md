[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [BlochHistory.svelte](../README.md) / BlochHistoryElement

# Class: BlochHistoryElement

Defined in: [BlochHistory.svelte.ts:22](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L22)

This class stores the necessary fields to save and restore a given state of both
the UI and the inner structure of the website.

## Constructors

### Constructor

> **new BlochHistoryElement**(`DM`, `finalDM`, `GM`, `pathVisible`): `BlochHistoryElement`

Defined in: [BlochHistory.svelte.ts:34](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L34)

#### Parameters

##### DM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

The density matrix before the edit

##### finalDM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

The density matrix after the edit

##### GM

[`GateMatrix`](../../Model.svelte/classes/GateMatrix.md)

The applied gate (optional)

##### pathVisible

`boolean` = `true`

Whether to show the path relative to this Element on the GUI

#### Returns

`BlochHistoryElement`

## Properties

### pathVisible

> **pathVisible**: `boolean`

Defined in: [BlochHistory.svelte.ts:26](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L26)

## Accessors

### DM

#### Get Signature

> **get** **DM**(): [`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

Defined in: [BlochHistory.svelte.ts:45](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L45)

##### Returns

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

#### Set Signature

> **set** **DM**(`DM`): `void`

Defined in: [BlochHistory.svelte.ts:48](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L48)

##### Parameters

###### DM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

##### Returns

`void`

***

### finalDM

#### Get Signature

> **get** **finalDM**(): [`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

Defined in: [BlochHistory.svelte.ts:52](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L52)

##### Returns

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

***

### GM

#### Get Signature

> **get** **GM**(): [`GateMatrix`](../../Model.svelte/classes/GateMatrix.md)

Defined in: [BlochHistory.svelte.ts:56](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L56)

##### Returns

[`GateMatrix`](../../Model.svelte/classes/GateMatrix.md)

#### Set Signature

> **set** **GM**(`GM`): `void`

Defined in: [BlochHistory.svelte.ts:59](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L59)

##### Parameters

###### GM

[`GateMatrix`](../../Model.svelte/classes/GateMatrix.md)

##### Returns

`void`

***

### path

#### Get Signature

> **get** **path**(): [`GatePath`](../../Model.svelte/classes/GatePath.md)

Defined in: [BlochHistory.svelte.ts:67](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L67)

If the current element is related to the application of a gate, returns the 
`GatePath` relative to the application of `GM` of the initial state of the 
density matrix `DM`

##### Returns

[`GatePath`](../../Model.svelte/classes/GatePath.md)

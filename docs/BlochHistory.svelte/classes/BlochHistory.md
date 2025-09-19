[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [BlochHistory.svelte](../README.md) / BlochHistory

# Class: BlochHistory

Defined in: [BlochHistory.svelte.ts:83](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L83)

The class implements the full history of the actions performed by the user on the GUI.
It can be seen as a list of `BlochHistoryElements` which performs all the operations
needed to insert elements and advance/restore the history (basically CTRL+Z and CTRL+Y)

## Constructors

### Constructor

> **new BlochHistory**(`DM`): `BlochHistory`

Defined in: [BlochHistory.svelte.ts:95](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L95)

#### Parameters

##### DM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

The initial state to use for setting the first state of the history

#### Returns

`BlochHistory`

## Accessors

### list

#### Get Signature

> **get** **list**(): [`BlochHistoryElement`](BlochHistoryElement.md)[]

Defined in: [BlochHistory.svelte.ts:172](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L172)

List of the BlochHistoryElements from the beginning up to the current element (i.e. 
elements that have been "undone" are not returned.
)

##### Returns

[`BlochHistoryElement`](BlochHistoryElement.md)[]

***

### nameList

#### Get Signature

> **get** **nameList**(): `string`[]

Defined in: [BlochHistory.svelte.ts:176](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L176)

##### Returns

`string`[]

***

### earliestChange

#### Get Signature

> **get** **earliestChange**(): `boolean`

Defined in: [BlochHistory.svelte.ts:192](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L192)

`true` if we are at the beginning of the history

##### Returns

`boolean`

***

### latestChange

#### Get Signature

> **get** **latestChange**(): `boolean`

Defined in: [BlochHistory.svelte.ts:198](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L198)

`true` if we are at the end of the history

##### Returns

`boolean`

***

### currentIdx

#### Get Signature

> **get** **currentIdx**(): `number`

Defined in: [BlochHistory.svelte.ts:204](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L204)

index of the current element of the history

##### Returns

`number`

## Methods

### addElement()

> **addElement**(`DM`, `finalDM`, `GM`): `void`

Defined in: [BlochHistory.svelte.ts:109](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L109)

Adds an element to the history. If the state of the list was not at the latest change
it also deletes all the "undone" items.

#### Parameters

##### DM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

The density matrix before the edit

##### finalDM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

The density matrix after the edit

##### GM

[`GateMatrix`](../../Model.svelte/classes/GateMatrix.md) = `null`

The applied gate (optional)

#### Returns

`void`

***

### undo()

> **undo**(`DM`): `void`

Defined in: [BlochHistory.svelte.ts:134](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L134)

Undoes the previous operation restoring DM to the previous state.
The function also performs the necessary operations to hide the GatePaths
that should not be displayed (i.e. that are in the "future")

#### Parameters

##### DM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

#### Returns

`void`

***

### redo()

> **redo**(`DM`): `void`

Defined in: [BlochHistory.svelte.ts:156](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/BlochHistory.svelte.ts#L156)

#### Parameters

##### DM

[`DensityMatrix`](../../Model.svelte/classes/DensityMatrix.md)

#### Returns

`void`

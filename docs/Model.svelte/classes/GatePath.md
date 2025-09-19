[**unBLOCHed Documentation v0.0.1**](../../README.md)

***

[unBLOCHed Documentation](../../modules.md) / [Model.svelte](../README.md) / GatePath

# Class: GatePath

Defined in: [Model.svelte.ts:974](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L974)

Represents the path traced by a quantum state under gate application on the Bloch sphere.
Used for visualizing how quantum gates move states around the Bloch sphere.

 GatePath

## Example

```ts
// Create a path for a π/2 rotation around the X-axis starting from |0⟩
const xRotPath = new GatePath([0, 0, 1], [1, 0, 0], Math.PI/2);
```

## Constructors

### Constructor

> **new GatePath**(`startingPoint`, `axis`, `angle`): `GatePath`

Defined in: [Model.svelte.ts:988](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L988)

Creates a new GatePath instance

#### Parameters

##### startingPoint

\[`number`, `number`, `number`\]

Initial position on Bloch sphere [x, y, z]

##### axis

\[`number`, `number`, `number`\]

Rotation axis [x, y, z]

##### angle

`number`

Rotation angle in radians

#### Returns

`GatePath`

## Properties

### startingPoint

> **startingPoint**: \[`number`, `number`, `number`\]

Defined in: [Model.svelte.ts:976](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L976)

Starting point of the path on the Bloch sphere

***

### axis

> **axis**: \[`number`, `number`, `number`\]

Defined in: [Model.svelte.ts:978](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L978)

Rotation axis for the gate operation

***

### angle

> **angle**: `number`

Defined in: [Model.svelte.ts:980](https://github.com/gamberoillecito/unBLOCHed/blob/b53c8848a2b327b7ed051e3c1a23d4b77bd5cddb/src/lib/components/Model.svelte.ts#L980)

Rotation angle in radians

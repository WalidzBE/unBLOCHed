<script lang="ts">
	import { T } from '@threlte/core';
	import { MathUtils, Color, DoubleSide } from 'three';

	/**
	 * Properties interface for the BlochSphere component
	 * @interface Props
	 */
	interface Props  {
	  /** Color for the latitude and longitude lines on the sphere */
	  lat_long_color?: Color;
	  /** Color of the transparent sphere mesh */
	  sphere_color?: Color;
	  /** Opacity level of the transparent sphere (0-1) */
	  sphere_opacity?: number;
	  /** Radius of the Bloch sphere */
	  sphere_radius?: number;
	  /** Number of latitude circles to display */
	  num_latitudes?: number;
	  /** Number of longitude circles to display */
	  num_longitudes?: number;
	  /** Thickness of the latitude and longitude lines */
	  lat_long_thickness?: number;
	  /** Opacity of the latitude and longitude lines (0-1) */
	  lat_long_opacity?: number;
	}

	let {
		lat_long_color = new Color().setHSL(0, 0, 0.2),
		sphere_color = new Color().setHSL(0, 0, 0.5),
		sphere_opacity = 0.1,
		sphere_radius = 1,
		num_latitudes = 1,
		num_longitudes = 2,
		lat_long_thickness = 0.002,
		lat_long_opacity = 1
	}:Props = $props();

	/**
	 * Calculate the vertical spacing between latitude circles
	 * @param {number} sphereRad - The radius of the sphere
	 * @param {number} numLatitudes - Number of latitude circles
	 * @returns {number} The spacing between latitude circles
	 */
	function latitudeSpacing(sphereRad: number, numLatitudes: number) {
		let spacing = (sphereRad * 2) / (numLatitudes + 1);
		return spacing;
	}

	/**
	 * Calculate the vertical offset for a specific latitude circle
	 * @param {number} sphereRad - The radius of the sphere
	 * @param {number} prog - The index of the current latitude circle
	 * @param {number} numLatitudes - Total number of latitude circles
	 * @returns {number} The vertical offset from the center of the sphere
	 */
	function latitudeOffset(sphereRad: number, prog: number, numLatitudes: number) {
		let spacing = latitudeSpacing(sphereRad, numLatitudes);
		let offset = -(sphereRad - spacing) + spacing * prog;
		return offset;
	}

	/**
	 * Calculate the radius of a latitude circle at a specific height on the sphere
	 * @param {number} sphereRad - The radius of the sphere
	 * @param {number} prog - The index of the current latitude circle
	 * @param {number} numLatitudes - Total number of latitude circles
	 * @returns {number} The radius of the latitude circle
	 */
	function latitudeRadius(sphereRad: number, prog: number, numLatitudes: number) {
		let spacing = latitudeSpacing(sphereRad, numLatitudes);
		let rad = Math.sqrt(sphereRad ** 2 - ((prog - Math.floor(numLatitudes / 2)) * spacing) ** 2);
		return rad;
	}
</script>

<T.Group>
	<!-- Latitudes -->
	{#each Array(num_latitudes) as _, iter}
		<T.Mesh
			rotation.x={MathUtils.degToRad(90)}
			position.y={latitudeOffset(sphere_radius, iter, num_latitudes)}
		>
			<T.TorusGeometry
				args={[latitudeRadius(sphere_radius, iter, num_latitudes), lat_long_thickness]}
			/>

			<T.LineBasicMaterial
				castshadow={false}
				receiveshadow={false}
				color={lat_long_color}
				transparent
				opacity={lat_long_opacity}
			/>
		</T.Mesh>
	{/each}

	<!-- Longitudes -->
	{#each Array(num_longitudes) as _, iter}
		<T.Mesh rotation.y={MathUtils.degToRad((360 / num_longitudes) * iter/2)}>
			<T.TorusGeometry args={[sphere_radius, lat_long_thickness]} />

			<T.LineBasicMaterial
				castshadow={false}
				receiveshadow={false}
				color={lat_long_color}
				transparent
				opacity={lat_long_opacity}
			/>
		</T.Mesh>
	{/each}

	<!-- Transparent mesh -->
	<T.Mesh>
		<T.SphereGeometry args={[1, 50, 50]} />
		<T.MeshPhongMaterial
			color={sphere_color}
			transparent
			castShadow
			opacity={sphere_opacity}
            side={DoubleSide}
			depthWrite={false}
		/>
	</T.Mesh>
</T.Group>

import {
  Box3,
  BufferGeometry,
  CatmullRomCurve3,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  ShaderMaterial,
  Shape,
  ShapeGeometry,
  TubeGeometry,
  Vector3,
  type Object3D,
  type Raycaster,
} from "three";

const leafStyles = {
  basil: { width: 0.31, tip: 0.72, teeth: 0.03, ridges: 8, length: 0.059, tiers: 5 },
  parsley: { width: 0.36, tip: 0.54, teeth: 0.23, ridges: 6, length: 0.033, tiers: 0 },
  rosemary: { width: 0.105, tip: 0.47, teeth: 0, ridges: 1, length: 0.029, tiers: 11 },
  mint: { width: 0.33, tip: 0.65, teeth: 0.17, ridges: 10, length: 0.055, tiers: 5 },
};
type Herb = keyof typeof leafStyles;

function makeBlade(herb: Herb) {
  const { width, tip, teeth, ridges } = leafStyles[herb];
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const rows = herb === "rosemary" ? 8 : 24;
  const columns = 4;
  for (let row = 0; row <= rows; row++) {
    const along = row / rows;
    const outline = Math.pow(Math.sin(Math.PI * along), tip) * (1.12 - 0.33 * along);
    const serration = 1 - (teeth * (1 - Math.cos(along * ridges * Math.PI * 2))) / 2;
    for (let column = 0; column <= columns; column++) {
      const across = column / columns;
      const side = 2 * across - 1;
      const bend = 0.15 * Math.sin(along * Math.PI) - 0.12 * along ** 3;
      const cupping = 0.12 * Math.abs(side) ** 1.65 * outline;
      positions.push(side * width * outline * serration, bend - cupping, along);
      uvs.push(across, along);
      if (row && column) {
        const current = positions.length / 3 - 1;
        const prior = current - columns - 1;
        indices.push(prior - 1, current - 1, prior, prior, current - 1, current);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function makeSoil() {
  const outline = new Shape();
  outline.moveTo(0.029, -0.028);
  outline.lineTo(0.029, 0.028);
  outline.quadraticCurveTo(0.029, 0.058, 0, 0.058);
  outline.quadraticCurveTo(-0.029, 0.058, -0.029, 0.028);
  outline.lineTo(-0.029, -0.028);
  outline.quadraticCurveTo(-0.029, -0.058, 0, -0.058);
  outline.quadraticCurveTo(0.029, -0.058, 0.029, -0.028);
  return new ShapeGeometry(outline);
}

export function addHerbs(scene: Object3D) {
  // Dimensions come from the supplied CAD file in meters, after converting Z-up to Y-up.
  const potSurface = 0.122;
  const lightBarUnderside = 0.344308;
  const oneInch = 0.0254;
  const plants = [
    { herb: "basil", x: -0.1275, shoots: 8, height: 0.183, spread: 0.048, clearance: oneInch },
    {
      herb: "parsley",
      x: -0.0425,
      shoots: 12,
      height: 0.185,
      spread: 0.043,
      clearance: oneInch + 0.005,
    },
    { herb: "rosemary", x: 0.0425, shoots: 9, height: 0.186, spread: 0.038, clearance: oneInch },
    { herb: "mint", x: 0.1275, shoots: 8, height: 0.18, spread: 0.047, clearance: oneInch + 0.003 },
  ] satisfies {
    herb: Herb;
    x: number;
    shoots: number;
    height: number;
    spread: number;
    clearance: number;
  }[];
  const stemMaterial = new MeshBasicMaterial();
  const leafMaterial = new ShaderMaterial({
    side: DoubleSide,
    vertexShader: `
      varying vec2 bladeUv;
      void main() {
        bladeUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 bladeUv;
      void main() {
        // Draw the outline and midrib, with depth-tested white between them to hide rear leaves.
        float pixel = max(fwidth(bladeUv.x), 0.0001);
        float edge = min(bladeUv.x, 1.0 - bladeUv.x) / pixel;
        float rib = abs(bladeUv.x - 0.5) / pixel;
        float outline = 1.0 - smoothstep(0.16, 0.78, edge);
        float midrib = (1.0 - smoothstep(0.08, 0.65, rib)) * 0.64;
        gl_FragColor = vec4(vec3(1.0 - max(outline, midrib)), 1.0);
      }
    `,
  });
  const soil = makeSoil();
  const surfaces: Mesh[] = [];
  scene.traverse((object) => {
    if (object instanceof Mesh) surfaces.push(object);
  });
  const plantBySurface = new Map<Object3D, Group>();

  const herbs = plants.map(({ herb, x, shoots, height, spread, clearance }, plantIndex) => {
    const plant = new Group();
    plant.name = herb;
    plant.position.set(x, potSurface, 0);
    const growth = new Group();
    plant.add(growth);
    const soilSurface = new Mesh(soil, stemMaterial);
    soilSurface.position.copy(plant.position);
    soilSurface.rotation.x = -Math.PI / 2;
    scene.add(soilSurface, plant);
    surfaces.push(soilSurface);

    const blade = makeBlade(herb);
    const { length, tiers } = leafStyles[herb];
    const leaves: { pivot: Group; tip: number; size: number; delay: number }[] = [];

    function addLeaf(position: Vector3, angle: number, tip: number, size: number, delay: number) {
      const pivot = new Group();
      pivot.position.copy(position);
      pivot.rotation.set(tip, angle, 0, "YXZ");
      pivot.scale.setScalar(size);
      pivot.add(new Mesh(blade, leafMaterial));
      growth.add(pivot);
      leaves.push({ pivot, tip, size, delay });
    }

    function addStem(curve: CatmullRomCurve3, radius: number) {
      growth.add(new Mesh(new TubeGeometry(curve, 12, radius, 5, false), stemMaterial));
    }

    function addParsleyFan(position: Vector3, angle: number, size: number, delay: number) {
      for (let leaflet = -2; leaflet <= 2; leaflet++) {
        const distance = Math.abs(leaflet);
        addLeaf(
          position,
          angle + leaflet * 0.72,
          -0.18 + distance * 0.13,
          size * (1 - distance * 0.19),
          delay + distance * 0.06,
        );
      }
    }

    for (let shoot = 0; shoot < shoots; shoot++) {
      const angle = shoot * 2.39996 + plantIndex * 0.8;
      const variation = 0.5 + 0.5 * Math.sin(shoot * 12.67 + plantIndex * 15.1);
      const stemHeight = height * (shoot === 0 ? 1 : 0.56 + 0.43 * variation);
      const reach = spread * (shoot === 0 ? 0.2 : 0.5 + 0.5 * (1 - variation));
      const outward = new Vector3(Math.sin(angle), 0, Math.cos(angle));
      const end = outward.clone().multiplyScalar(reach).setY(stemHeight);
      const start = outward.clone().multiplyScalar(0.003);
      const mid = outward
        .clone()
        .multiplyScalar(reach * 0.32)
        .setY(stemHeight * 0.55);
      const curve = new CatmullRomCurve3([start, mid, end]);
      addStem(curve, herb === "rosemary" ? 0.001 : 0.00125);

      if (herb === "parsley") {
        addParsleyFan(end, angle, length * (0.88 + variation * 0.2), 0.58 + variation * 0.1);
        const fork = curve.getPoint(0.52);
        const sideTip = fork.clone().addScaledVector(outward, 0.021);
        sideTip.y += 0.026;
        const branch = new CatmullRomCurve3([fork, fork.clone().lerp(sideTip, 0.55), sideTip]);
        addStem(branch, 0.0009);
        addParsleyFan(sideTip, angle + 0.4, length * 0.76, 0.38);
        continue;
      }

      for (let tier = 0; tier < tiers; tier++) {
        const level = tier / tiers;
        const attachment = curve.getPoint(0.23 + level * 0.74);
        const along = angle + tier * (Math.PI / 2 + 0.14);
        const size = length * (1 - 0.47 * level) * (0.85 + variation * 0.22);
        for (let side = 0; side < 2; side++) {
          addLeaf(
            attachment,
            along + side * Math.PI,
            -0.26 + variation * 0.4 - level * 0.17,
            size,
            0.26 + level * 0.48 + variation * 0.13,
          );
        }
      }
      addLeaf(end, angle + 0.4, -0.76, length * 0.48, 0.88);
    }

    const canopy = new Box3().setFromObject(plant, true);
    const heightScale = (lightBarUnderside - clearance - potSurface) / (canopy.max.y - potSurface);
    growth.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      surfaces.push(object);
      plantBySurface.set(object, plant);
    });
    return { plant, growth, leaves, heightScale };
  });

  const growthSpeed = 1.25;
  const duration = 5.45 / growthSpeed;
  function pose(seconds: number) {
    for (const [index, { plant, growth, leaves, heightScale }] of herbs.entries()) {
      const age = seconds * growthSpeed - 0.28 - 0.31 * index;
      const grow = MathUtils.smootherstep(age, 0, 2.75);
      plant.visible = age > 0;
      growth.scale.set(0.22 + 0.78 * grow, Math.max(0.001, grow) * heightScale, 0.22 + 0.78 * grow);
      const shake = Math.max(0, age - 2.7);
      const amplitude = 0.052 * Math.exp(-4.2 * shake) * MathUtils.smoothstep(shake, 0, 0.1);
      growth.rotation.x = Math.sin(shake * 21) * amplitude;
      growth.rotation.z = Math.sin(shake * 18) * amplitude;
      for (const { pivot, tip, size, delay } of leaves) {
        const unfolding = MathUtils.smootherstep(age, 0.75 + delay * 1.35, 1.55 + delay * 1.35);
        pivot.visible = unfolding > 0;
        pivot.scale.set(size * unfolding ** 1.4, size * unfolding, size * unfolding);
        pivot.rotation.x =
          MathUtils.lerp(-1.4, tip, unfolding) + Math.sin(shake * 26 + delay * 8) * amplitude * 1.5;
      }
    }
  }

  let hovered: Group | undefined;
  const shakeTimes = new Map<Group, number>();
  const hoverDuration = 0.72;

  function hover(raycaster?: Raycaster) {
    let plant: Group | undefined;
    if (raycaster) {
      scene.updateMatrixWorld();
      const visibleSurfaces = surfaces.filter((surface) => {
        const owner = plantBySurface.get(surface);
        return !owner || (owner.visible && surface.parent?.visible);
      });
      const [hit] = raycaster.intersectObjects(visibleSurfaces, false);
      if (hit) plant = plantBySurface.get(hit.object);
    }
    if (plant === hovered) return;
    hovered = plant;
    if (plant && !shakeTimes.has(plant)) shakeTimes.set(plant, 0);
  }

  function animateHover(delta: number, enabled: boolean) {
    const changed = shakeTimes.size > 0;
    for (const [plant, previousTime] of shakeTimes) {
      const time = previousTime + delta;
      if (!enabled || time >= hoverDuration) {
        plant.rotation.set(0, 0, 0);
        shakeTimes.delete(plant);
        continue;
      }
      const amplitude = 0.115 * Math.exp(-4 * time) * MathUtils.smoothstep(time, 0, 0.075);
      plant.rotation.x = Math.sin(time * 23) * amplitude * 0.55;
      plant.rotation.z = Math.sin(time * 26) * amplitude;
      shakeTimes.set(plant, time);
    }
    return changed;
  }

  return { duration, pose, hover, animateHover, leafMaterial };
}

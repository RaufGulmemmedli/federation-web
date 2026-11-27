import * as THREE from "three";

/**
 * Source models arrive at whatever scale their exporter used — the Mixamo rig
 * is in centimetres, the photo scan came out about 1.15 m tall. Measure the
 * rest pose and return the transform that makes the figure `height` metres
 * tall, standing on y = 0 and centred on the origin.
 */
export function fitToHeight(object: THREE.Object3D, height: number) {
  object.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(object);
  const size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3());
  const scale = size.y > 0.001 ? height / size.y : 1;
  return {
    scale,
    position: new THREE.Vector3(
      -centre.x * scale,
      -box.min.y * scale,
      -centre.z * scale,
    ),
  };
}

/**
 * The field of view is vertical, so a narrow viewport crops a standing figure
 * sideways. Returns how far the camera has to back off to keep it in frame.
 */
export function fitDistance(width: number, height: number, minAspect = 1.15) {
  const aspect = width / Math.max(height, 1);
  return aspect < minAspect
    ? THREE.MathUtils.clamp(minAspect / aspect, 1, 1.8)
    : 1;
}

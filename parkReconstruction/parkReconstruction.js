function calculateSurfaceArea(shapeType, param1, param2) {
  if (!Number.isFinite(param1) || param1 <= 0) {
    return 0;
  }
  if (
    shapeType !== "cube" &&
    shapeType !== "cylinder" &&
    shapeType !== "circle"
  ) {
    return 0;
  }

  if (shapeType === "cylinder" && (!Number.isFinite(param2) || param2 <= 0)) {
    return 0;
  }

  if (shapeType === "cube") {
    return 6 * param1 ** 2;
  }
  if (shapeType === "cylinder") {
    return 2 * Math.PI * param1 * (param1 + param2);
  }

  if (shapeType === "circle") {
    return Math.PI * param1 ** 2;
  }
}

function calculatePaintBoxes(area, layersCount = 1) {
  if (
    !Number.isFinite(area) ||
    area <= 0 ||
    !Number.isFinite(layersCount) ||
    layersCount <= 0
  ) {
    return 0;
  }

  const boxes = area * layersCount;
  const L = boxes * 0.1;
  return Math.ceil(L / 1);
}

const cubeEdge = 5;
const cubeArea = calculateSurfaceArea("cube", cubeEdge);
console.log(" S_cube  :>> ", cubeArea);

const cylinderRadius = 2;
const cylinderHeight = 5;
const cylinderArea = calculateSurfaceArea(
  "cylinder",
  cylinderRadius,
  cylinderHeight,
);
console.log("S_cylinder :>> ", cylinderArea);

const circleRadius = 2;
const circleArea = calculateSurfaceArea("circle", circleRadius);
console.log(" S_circle  :>> ", circleArea);

const boxesForCylinder = calculatePaintBoxes(cylinderArea, 2);
console.log("boxesForCylinder :>> ", boxesForCylinder);

const boxesCubLayers = calculatePaintBoxes(cubeArea, 3);
console.log("boxesCubeLayers :>> ", boxesCubLayers);

const boxesCircleLayers = calculatePaintBoxes(circleArea, 3);
console.log("boxesCircleLayers :>> ", boxesCircleLayers);

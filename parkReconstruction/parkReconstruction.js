function calculateSurfaceArea(shapeType, param1, param2) {
  if (!Number.isFinite(param1) || param1 <= 0) {
    return 0;
  }
  if (shapeType !== "cube" && shapeType !== "cylinder") {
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

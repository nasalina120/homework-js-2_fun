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

function printPaintReport(shape, layersCount, area, boxesCount) {
  if (area === 0 || boxesCount === 0) {
    console.log("Неможливо виконати розрахунок через некоректні дані.");
  } else {
    console.log(
      `Для фарбування фігури [${shape}] у [${layersCount}] шарів необхідно придбати [${boxesCount}] банок фарби.`,
    );
  }
}

const cubeEdge = 5;
const layersForCube = 3;
const cubeArea = calculateSurfaceArea("cube", cubeEdge);
const boxesForCube = calculatePaintBoxes(cubeArea, layersForCube);
printPaintReport("cube", layersForCube, cubeArea, boxesForCube);

const cylinderRadius = 2;
const cylinderHeight = 5;
const layersForCylinder = 2;
const cylinderArea = calculateSurfaceArea(
  "cylinder",
  cylinderRadius,
  cylinderHeight,
);
const boxesForCylinder = calculatePaintBoxes(cylinderArea, layersForCylinder);
printPaintReport("cylinder", layersForCylinder, cylinderArea, boxesForCylinder);

const circleRadius = 2;
const layersForCircle = 3;
const circleArea = calculateSurfaceArea("circle", circleRadius);
const boxesForCircle = calculatePaintBoxes(circleArea, layersForCircle);
printPaintReport("circle", layersForCircle, circleArea, boxesForCircle);

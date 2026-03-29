/* jshint esversion: 6 */

import {
    SVG,
    ColorInput
} from "../libgui/modules.js";

import {
    main
} from './modules.js';

var minSize = 1000;

export const builder = {};

builder.maxGeneration = 2;
builder.drawGeneration = 2;
builder.tileInverted = null;

const tileColors = ['#ffffff', '#000000'];

var order, inflation;
var basisX = [];
var basisY = [];

// protoTiles has the definition of the tiles from the definition of the tiling/fractal
var protoTiles = {};
// tileNames are the keys to the protoTiles object fields, these are tile objects with the definitions of a tile
// its shape ..., and substitution or comosition
var tileNames = [];

var initialTileController;

// scaling: SVGScale corresponds to the unit in a drawing
var SVGScale = 1;

builder.init = function() {
    const gui = main.gui;
    builder.maxGenerationController = gui.add({
        type: 'number',
        params: builder,
        property: 'maxGeneration',
        labelText: 'highest generation',
        min: 0,
        step: 1,
        onChange: function() {
            main.create();
            main.draw();
        }
    });
    builder.maxGenerationController.addHelp('Number of iterations or highest generation, that gets calculated. You can only show generations lower or equal to this. Attention: Computing time increases exponentially');
    builder.drawGenController = gui.add({
        type: 'number',
        params: builder,
        property: 'drawGeneration',
        labelText: 'draw generation',
        min: 0,
        step: 1,
        onChange: function() {
            main.draw();
        }
    });
};

// working with vectors
//==================================================

// transform a vector from order-fold coordinates to cartesian coordinates
// return as array [x,y]
function cartesianVector(vector) {
    let x = 0;
    let y = 0;
    const length = vector.length;
    for (let j = 0; j < length; j++) {
        const amplitude = vector[j];
        x += amplitude * basisX[j];
        y += amplitude * basisY[j];
    }
    return [x, y];
}

// transforming an array of vectors with order-fold coordinates to 
// an array with cartesian coordinate pairs (returned)
function cartesianVectors(vectors) {
    let result = [];
    const length = vectors.length;
    for (let j = 0; j < length; j++) {
        const vector = cartesianVector(vectors[j]);
        result.push(vector[0], vector[1]);
    }
    return result;
}

// for an array of arrays of vectors
function arrayOfCartesianVectors(arrayOfVectors) {
    let result = [];
    arrayOfVectors.forEach(vectors => result.push(cartesianVectors(vectors)));
    return result;
}

// for arrays of vectors as coordinate pairs
// first rotate and scale, and then translate an array of coordinate pairs
// the rotation angle is nRot*2*pi/order,
// the scale is a parameter
// translation is given in components
// returns the transformed array
function transformedVectors(vectors, nRot, scale, translateX, translateY) {
    const cosAlpha = scale * basisX[nRot];
    const sinAlpha = scale * basisY[nRot];
    const result = [];
    result.length = vectors.length;
    length = vectors.length;
    for (let j = 0; j < length; j += 2) {
        const x = vectors[j];
        const y = vectors[j + 1];
        result[j] = cosAlpha * x - sinAlpha * y + translateX;
        result[j + 1] = sinAlpha * x + cosAlpha * y + translateY;
    }
    return result;
}

// for an array of arrays of vector components
function arrayOfTransformedVectors(arrayOfVectors, nRot, scale, translateX, translateY) {
    let result = [];
    arrayOfVectors.forEach(vectors => result.push(transformedVectors(vectors, nRot, scale, translateX, translateY)));
    return result;
}

// reading the definition of the tiling or fractal

builder.defineTiling = function(definition) {
    const gui = main.gui;
    // initialize canvas dimensions depending on the definition
    let centerX = 0;
    let centerY = 0;
    let range = 3;
    if ('weave' in definition) {
        main.weave = definition.weave;
    } else {
        main.weave = false;
    }
    if ('dots' in definition) {
        main.dots = definition.dots;
    } else {
        main.dots = false;
    }
    if ('center' in definition) {
        centerX = definition.center[0];
        centerY = definition.center[1];
    }
    if ('range' in definition) {
        range = definition.range;
    }
    SVG.setMinViewWidthHeight(minSize, minSize);
    // SVGScale is number of SVG 'pixels' per logical unit
    SVGScale = minSize / range;
    const shiftX = 0.5 - centerX / range;
    const shiftY = 0.5 + centerY / range;
    SVG.setViewShifts(shiftX, shiftY);
    // drawing controlls
    // set the generation to draw upon loading the definition, default is 2
    if ('drawGeneration' in definition) {
        builder.drawGenController.setValueOnly(definition.drawGeneration);
    } else {
        builder.drawGenController.setValueOnly(2);
    }

    // ui elements (on demand)
    // switching fill for polygons on and off, or nothing at all
    let fill = true;
    if ('fill' in definition) {
        fill = definition.fill;
    }
    main.drawFillController.setValueOnly(fill);
    if (fill) {
        main.drawFillController.show();
    } else {
        main.drawFillController.hide();
    }
    // heavy outline for initial polygon, switching on or off, or hiding controls
    let outline = true;
    if ('outline' in definition) {
        outline = definition.outline;
    }
    main.OutlineOnOffController.setValueOnly(outline);
    if (outline) {
        main.outlineColorController.show();
        main.outlineSizeController.show();
    } else {
        main.outlineColorController.hide();
        main.outlineSizeController.hide();
    }
    if ('markerSize' in definition) {
        main.markerSizeController.setValueOnly(definition.markerSize);
    } else {
        main.markerSizeController.setValueOnly(0.1);
    }
    // generate all generations up to maxGeneration
    //  this is the highest generation you can display
    let maxGeneration = 4;
    if ('maxGeneration' in definition) {
        maxGeneration = definition.maxGeneration;
    }
    builder.maxGenerationController.setValueOnly(maxGeneration);

    // define the tiles of the tiling/fractal
    // inflation ratio of substitution method, typically for tilings
    inflation = 1;
    if ('inflation' in definition) {
        inflation = definition.inflation;
    }
    // order of the rotation group of the tiling/fractal, default is 5
    order = 5;
    if ('order' in definition) {
        order = definition.order;
    }
    // generating the corresponding basis vectors at multiples of 2 pi/order
    basisX.length = 2 * order;
    basisY.length = basisX.length;
    const dalpha = 2 * Math.PI / order;
    let alpha = 0;
    for (let i = 0; i < basisX.length; i++) {
        basisX[i] = Math.cos(alpha);
        basisY[i] = Math.sin(alpha);
        alpha += dalpha;
    }
    // definition.tiles is an object
    // stored as prototyles, has the various tile definitions
    if ('tiles' in definition) {
        protoTiles = definition.tiles;
    } else {
        protoTiles = {
            none: {}
        };
    }
    // each definition of a tile is a field, with the tile name as key
    // get all tile names=keys
    tileNames = Object.keys(protoTiles);
    const tileNamesLength = tileNames.length;
    let initialTile = tileNames[0];
    // determine initial tile for the substitution, default is the first tile
    if ('initial' in definition) {
        if (tileNames.indexOf(definition.initial) >= 0) {
            initialTile = definition.initial;
        }
    }
    builder.initialTile = initialTile;
    // each tile may be choosen as initial tile, 
    // destroy previous controller with its options
    // create a new controller
    if (initialTileController) {
        initialTileController.destroy();
    }
    initialTileController = gui.add({
        type: 'selection',
        params: builder,
        property: 'initialTile',
        options: tileNames,
        labelText: 'initial tile',
        onChange: function() {
            main.create();
            main.draw();
        }
    });
    initialTileController.addHelp('Choose the initial tile or configuration used in the substitution');
    // check if there are markers, in case add controls
    let hasMarker = false;
    let hasDecoLine = false;
    let hasDecoLines = false;
    let hasDecoArcs = false;
    for (let i = 0; i < tileNamesLength; i++) {
        const tileName = tileNames[i];
        const protoTile = protoTiles[tileName];
        hasMarker = hasMarker || protoTile.marker;
        hasDecoLine = hasDecoLine || protoTile.line;
        hasDecoLines = hasDecoLines || protoTile.lines;
        hasDecoArcs = hasDecoArcs || protoTile.arcs;
    }
    if (hasMarker) {
        main.markerColorController.show();
        main.markerSizeController.show();
    } else {
        main.markerColorController.hide();
        main.markerSizeController.hide();
    }

    main.decoLineColorController.hide();
    main.decoLineSizeController.hide();
    main.decoLineController.hide();
    main.decoLinesController.hide();
    main.decoArcController.hide();

    if (hasDecoLine) {
        main.decoLineColorController.show();
        main.decoLineSizeController.show();
        main.decoLineController.show();
    }

    if (hasDecoLines) {
        main.decoLineColorController.show();
        main.decoLineSizeController.show();
        main.decoLinesController.show();
    }

    if (hasDecoArcs) {
        main.decoLineColorController.show();
        main.decoLineSizeController.show();
        main.decoArcController.show();
    }

    if (main.dots) {
        main.dotSizeController.show();
    } else {
        main.dotSizeController.hide();
    }

    if (main.weave) {
        main.weaveColorInController.show();
        main.weaveWidthInController.show();
        main.weaveColorOutController.show();
        main.weaveWidthOutController.show();
    } else {
        main.weaveColorInController.hide();
        main.weaveWidthInController.hide();
        main.weaveColorOutController.hide();
        main.weaveWidthOutController.hide();
    }

    // if there are fill colors add color controllers for tiles, load color
    // first remove preexisting tile color controllers
    if (builder.tileInverted !== null) {
        gui.remove(builder.tileInverted);
        builder.tileInverted = null;
    }
    if (fill) {
        builder.tileInverted = gui.addFolder('tile colors inversion');
        for (let i = 0; i < tileNamesLength; i++) {
            const tileName = tileNames[i];
            const protoTile = protoTiles[tileName];
            if (!('inverted' in protoTile)) {
                protoTile.inverted = false;
            }
            if (!('colorInverted' in protoTile)) {
                protoTile.colorInverted = false;
            }
            builder.tileInverted.add({
                type: 'boolean',
                params: protoTile,
                property: 'inverted',
                labelText: tileName + " shape mod",
                onChange: main.draw
            }).add({
                type: 'boolean',
                params: protoTile,
                property: 'colorInverted',
                labelText: "color inv",
                onChange: main.draw
            });
        }
    }
    // vectors in order-fold base, to transform to cartesian
    // if existing
    // tile.shape - array of vectors
    // tile.overprint - array of vectors
    // tile.border - array of vectors
    // tile.marker - single vector
    // tile.decoLine - array of vectors
    // tile.arcs - array of array of vectors (center, pointA,pointB going counterclockwise)
    // tile.lines - array of array of vectors (array of polylines)
    // tile.substitution.origin - array of vectors
    // tile.composition.origin - array of vectors
    for (let i = 0; i < tileNamesLength; i++) {
        const tileName = tileNames[i];
        const protoTile = protoTiles[tileName];
        if (protoTile.shape) {
            protoTile.cartesianShape = cartesianVectors(protoTile.shape);
        }
        if (protoTile.overprint) {
            protoTile.cartesianOverprint = cartesianVectors(protoTile.overprint);
        }
        if (protoTile.line) {
            protoTile.cartesianDecoLine = cartesianVectors(protoTile.line);
        }
        if (protoTile.arcs) {
            protoTile.cartesianArcs = arrayOfCartesianVectors(protoTile.arcs);
        }
        if (protoTile.lines) {
            protoTile.cartesianLines = arrayOfCartesianVectors(protoTile.lines);
        }
        if (protoTile.border) {
            if (protoTile.border.length === 0) {
                protoTile.border = protoTile.shape;
                protoTile.cartesianBorder = protoTile.cartesianShape;
            } else {
                protoTile.cartesianBorder = cartesianVectors(protoTile.border);
            }
        }
        if (protoTile.marker) {
            protoTile.cartesianMarker = cartesianVector(protoTile.marker);
        }
        if (!protoTile.type) {
            protoTile.type = 1;
        }
        if (protoTile.substitution) {
            const substitution = protoTile.substitution;
            const length = substitution.length;
            for (let i = 0; i < length; i++) {
                if (substitution[i].origin) {
                    substitution[i].cartesianOrigin = cartesianVector(substitution[i].origin);
                }
            }
        }
        if (protoTile.composition) {
            const composition = protoTile.composition;
            const length = composition.length;
            for (let i = 0; i < length; i++) {
                if (composition[i].origin) {
                    composition[i].cartesianOrigin = cartesianVector(composition[i].origin);
                }
            }
        }
        // determine if acute angle greater than 60 degrees: both truchets possible
        if (protoTile.shape) {
            console.log(tileName, protoTile.cartesianShape);
            const dx1 = protoTile.cartesianShape[0] - protoTile.cartesianShape[2];
            const dy1 = protoTile.cartesianShape[1] - protoTile.cartesianShape[3];
            const dx2 = protoTile.cartesianShape[4] - protoTile.cartesianShape[2];
            const dy2 = protoTile.cartesianShape[5] - protoTile.cartesianShape[3];
            const cosAngle = (dx1 * dx2 + dy1 * dy2) / Math.sqrt(dx1 * dx1 + dy1 * dy1) / Math.sqrt(dx2 * dx2 + dy2 * dy2);
            protoTile.isVide = (Math.abs(cosAngle) < 0.5);
            console.log(cosAngle, protoTile.isVide);
        }
    }
};

//  making the structure
//=========================================================================

// generations is an array of the various iterations of the tiling/fractal
// use for generating the tiling
// a single generation is an array of tile data
// each tile has a name (key to protoTiles), size, originX, originY, size

// drawingGenerations is a similar array for drawing, composed tiles are present as a single tile
// additional (cartesian) data to speed up drawing:
// shape -  array of cartesian coordinate pairs
// overprint - same
// border - same
// marker - same (single coordinate pair)

var generations = [];
var drawingGenerations = [];
var initialTile;

function addTile(tile, generation, drawIt = true) {
    tile.orientation %= order;
    const protoTile = protoTiles[tile.name];
    // if it is a composition, then it will be put into the composing parts 
    // for the generation of future generations
    // it is drawn as one tile
    if ('composition' in protoTile) {
        // the tile a composition of other tiles
        // generate these composing tiles and add them
        const composition = protoTile.composition;
        // decompose the tile
        // get info of the composed parent tile
        const parentOriginX = tile.originX;
        const parentOriginY = tile.originY;
        const parentSize = tile.size;
        const parentOrientation = tile.orientation;
        // default origin is same as parent tile origin
        let childOriginX = parentOriginX;
        let childOriginY = parentOriginY;
        // default orientation is same as mother tile
        let childOrientation = parentOrientation;
        // do each tile of the substitution          
        const compositionLength = composition.length;
        for (let compIndex = 0; compIndex < compositionLength; compIndex++) {
            const childTile = {};
            const childTileDefinition = composition[compIndex];
            childTile.name = childTileDefinition.name;
            // the child tiles may have reduced/different sizes (fractals)
            if (childTileDefinition.size) {
                childTile.size = parentSize * childTileDefinition.size;
            } else {
                childTile.size = parentSize;
            }
            // update origin for children if an origin is given
            // and reset orientation to orientation of mother tile
            if (childTileDefinition.origin) {
                childOrientation = parentOrientation;
                [childOriginX, childOriginY] = transformedVectors(childTileDefinition.cartesianOrigin, parentOrientation, parentSize, parentOriginX, parentOriginY);
            }
            // set origin of child tile
            childTile.originX = childOriginX;
            childTile.originY = childOriginY;
            // the orientation
            // childTileDefinition gives orientation: reset orientation
            // else use predicted value
            if ('orientation' in childTileDefinition) {
                childOrientation = parentOrientation + order + childTileDefinition.orientation;
            }
            childTile.orientation = childOrientation;
            // tile has angle property: increase orientation by this amount for next tile
            const childTileInfo = protoTiles[childTile.name];
            if (childTileInfo.angle) {
                childOrientation += childTileInfo.angle;
            }
            addTile(childTile, generation, false);
        }
    } else {
        // the tile is not a composition, add it to the (generating) tiles of the current generation
        generations[generation].push(tile);
    }
    if (drawIt) {
        // add tile to the list of tiles to draw
        drawingGenerations[generation].push(tile);
        // make cartesian vector data of the tile:
        // transform cartesian vectors of protoTile using geometry data of the tile
        const originX = tile.originX;
        const originY = tile.originY;
        const size = tile.size;
        const orientation = tile.orientation;
        if (protoTile.cartesianShape) {
            tile.cartesianShape = transformedVectors(protoTile.cartesianShape, orientation, size, originX, originY);
        }
        if (protoTile.cartesianOverprint) {
            tile.cartesianOverprint = transformedVectors(protoTile.cartesianOverprint, orientation, size, originX, originY);
        }
        if (protoTile.border) {
            tile.cartesianBorder = transformedVectors(protoTile.cartesianBorder, orientation, size, originX, originY);
        }
        if (protoTile.cartesianMarker) {
            tile.cartesianMarker = transformedVectors(protoTile.cartesianMarker, orientation, size, originX, originY);
        }
        if (protoTile.cartesianDecoLine) {
            tile.cartesianDecoLine = transformedVectors(protoTile.cartesianDecoLine, orientation, size, originX, originY);
        }
        if (protoTile.cartesianArcs) {
            tile.cartesianArcs = arrayOfTransformedVectors(protoTile.cartesianArcs, orientation, size, originX, originY);
        }
        if (protoTile.cartesianLines) {
            tile.cartesianLines = arrayOfTransformedVectors(protoTile.cartesianLines, orientation, size, originX, originY);
        }
    }
}

builder.create = function() {
    // initialization with base tile
    generations.length = builder.maxGeneration + 1;
    drawingGenerations.length = builder.maxGeneration + 1;
    generations[0] = [];
    drawingGenerations[0] = [];
    const tile = {
        name: builder.initialTile,
        originX: 0,
        originY: 0,
        size: SVGScale,
        orientation: 0
    };
    addTile(tile, 0);
    initialTile = tile;
    // repeat substitutions
    for (let childGeneration = 1; childGeneration <= builder.maxGeneration; childGeneration++) {
        const parentGeneration = generations[childGeneration - 1];
        generations[childGeneration] = [];
        drawingGenerations[childGeneration] = [];
        const parentGenerationLength = parentGeneration.length;
        // for each tile of the parent generation make its children tiles
        for (let tileIndex = 0; tileIndex < parentGenerationLength; tileIndex++) {
            const parentTileInfo = parentGeneration[tileIndex];
            if ('substitution' in protoTiles[parentTileInfo.name]) {
                const substitution = protoTiles[parentTileInfo.name].substitution;
                let parentOriginX = parentTileInfo.originX;
                let parentOriginY = parentTileInfo.originY;
                let parentSize = parentTileInfo.size;
                if (main.inflate) {
                    parentOriginX *= inflation;
                    parentOriginY *= inflation;
                } else {
                    parentSize /= inflation;
                }
                // default origin is same as parent tile origin
                let childOriginX = parentOriginX;
                let childOriginY = parentOriginY;
                // default orientation is same as mother tile
                const parentOrientation = parentTileInfo.orientation;
                let childOrientation = parentOrientation;
                // do each tile of the substitution          
                const substitutionLength = substitution.length;
                for (let subsIndex = 0; subsIndex < substitutionLength; subsIndex++) {
                    const childTile = {};
                    const childTileDefinition = substitution[subsIndex];
                    childTile.name = childTileDefinition.name;
                    // the child tiles may have reduced/different sizes (fractals)
                    if ('size' in childTileDefinition) {
                        childTile.size = parentSize * childTileDefinition.size;
                    } else {
                        childTile.size = parentSize;
                    }
                    // update origin for children if an origin property is given
                    // and reset child orientation to parent orientation
                    if ('origin' in childTileDefinition) {
                        childOrientation = parentOrientation;
                        [childOriginX, childOriginY] = transformedVectors(childTileDefinition.cartesianOrigin, parentOrientation, parentSize, parentOriginX, parentOriginY);
                    }
                    // set origin of child tile
                    childTile.originX = childOriginX;
                    childTile.originY = childOriginY;
                    // the orientation
                    // if childTileDefinition gives orientation: reset orientation
                    // else use predicted value
                    if ('orientation' in childTileDefinition) {
                        childOrientation = parentOrientation + order + childTileDefinition.orientation;
                    }
                    childTile.orientation = childOrientation;
                    // tile has angle property: increase orientation by this amount for next tile as preediction
                    const childTileInfo = protoTiles[childTile.name];
                    if ('angle' in childTileInfo) {
                        childOrientation += childTileInfo.angle;
                    }
                    addTile(childTile, childGeneration);
                }
            }
        }
    }
};

// drawing the structure
//=======================================

// no final stroke: draw fill and stroke (for overprinting) together
builder.drawOverprintStroke = function(tile) {
    const protoTile = protoTiles[tile.name];
    if ('shape' in protoTile) {
        SVG.createPolygon(tile.cartesianShape, {
            stroke: protoTile.color,
            fill: protoTile.color
        });
    }
};

var tilesToDraw;

function drawDecoLine() {
    const length = tilesToDraw.length;
    for (let i = 0; i < length; i++) {
        const tile = tilesToDraw[i];
        if (tile.cartesianDecoLine) {
            SVG.createPolyline(tile.cartesianDecoLine);
        }
    }
}

function drawDecoLines() {
    const length = tilesToDraw.length;
    for (let i = 0; i < length; i++) {
        const tile = tilesToDraw[i];
        if (tile.cartesianLines) {
            const lines = tile.cartesianLines;
            const linesLength = lines.length;
            for (let j = 0; j < linesLength; j++) {
                SVG.createPolyline(lines[j]);
            }
        }
    }
}


//list of corners with position and connection to other corners
const corners = [];
// list of unresolved corners
const todo = [];
const eps = 0.1;

//find corner with given coordinates or create one
// color

function findCorner(x, y) {
    const length = corners.length;
    for (let i = 0; i < length; i++) {
        let corner = corners[i];
        if ((Math.abs(x - corner.x) < eps) && (Math.abs(y - corner.y) < eps)) {
            return corner;
        }
    }
    let corner = {};
    corners.push(corner);
    corner.x = x;
    corner.y = y;
    corner.connections = [];
    corner.color = -1;
    return corner;
}

function drawWalkThrough() {
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#ffff00', '#0000ff'];
    const cornersLength = corners.length;
    // draw connections
    for (let iFrom = 0; iFrom < cornersLength; iFrom++) {
        const fromCorner = corners[iFrom];
        const toCorners = fromCorner.connections;
        const toCornersLength = toCorners.length;
        for (let iTo = 0; iTo < toCornersLength; iTo++) {
            const toCorner = toCorners[iTo];
            SVG.createPolyline([fromCorner.x, fromCorner.y, toCorner.x, toCorner.y]);
        }
    }
    // draw corners as colored dots
    const fx = corners[0].x;
    const fy = corners[0].y;
    const tx = corners[0].connections[0].x;
    const ty = corners[0].connections[0].y;
    const radius = main.dotSize * Math.sqrt((tx - fx) * (tx - fx) + (ty - fy) * (ty - fy));
    for (let iCorner = 0; iCorner < cornersLength; iCorner++) {
        const corner = corners[iCorner];
        const color = dotColors[corner.color];
        SVG.createCircle(corner.x, corner.y, radius, {
            fill: color
        });
    }
}

function makeTwoColors(generation) {
    tilesToDraw = drawingGenerations[generation];
    const tilesLength = tilesToDraw.length;
    // setup corners and their connections
    // including an array of corners of the tile
    corners.length = 0;
    // get corners of all tiles and their connected corners
    for (let i = 0; i < tilesLength; i++) {
        const tile = tilesToDraw[i];
        const protoTile = protoTiles[tile.name];
        tile.corners = [];
        const tileCorners = tile.corners;
        let cartesianCorners = tile.cartesianShape;
        if ('border' in protoTile) {
            cartesianCorners = tile.cartesianBorder;
        }
        const cartesianCornersLength = cartesianCorners.length;
        //first get corners
        for (let c = 0; c < cartesianCornersLength; c += 2) {
            let corner = findCorner(cartesianCorners[c], cartesianCorners[c + 1]);
            tileCorners.push(corner);
        }
        // now make connections of the corners, without backconnection
        const tileCornersLength = tileCorners.length;
        for (let iCorner = 1; iCorner < tileCornersLength; iCorner++) {
            tileCorners[iCorner - 1].connections.push(tileCorners[iCorner]);
            tileCorners[iCorner].connections.push(tileCorners[iCorner - 1]);
        }
        // close connection if full shape
        if (!('border' in protoTile)) {
            tileCorners[0].connections.push(tileCorners[tileCornersLength - 1]);
            tileCorners[tileCornersLength - 1].connections.push(tileCorners[0]);
        }
    }
    // now walk through
    todo.length = 0;
    const startCorner = corners[0];
    startCorner.color = 0;
    todo.push(startCorner);
    while (todo.length > 0) {
        const fromCorner = todo.pop();
        const toCornerColor = 1 - fromCorner.color;
        const toCorners = fromCorner.connections;
        const toCornersLength = toCorners.length;
        for (let iTo = 0; iTo < toCornersLength; iTo++) {
            const toCorner = toCorners[iTo];
            if (toCorner.color < 0) {
                toCorner.color = toCornerColor;
                todo.push(toCorner);
            }
        }
    }
    // drawWalkThrough();
}

function makeArc(center, corner1, corner2, radius, color) {
    const dx1 = corner1.x - center.x;
    const dx2 = corner2.x - center.x;
    const dy1 = corner1.y - center.y;
    const dy2 = corner2.y - center.y;
    const angle1 = Math.atan2(dy1, dx1);
    const angle2 = Math.atan2(dy2, dx2);
    // overprinting problem at borders of tiles
    const factor1 = radius / Math.sqrt(dx1 * dx1 + dy1 * dy1);
    const startX = center.x + factor1 * dx1;
    const startY = center.y + factor1 * dy1;
    const factor2 = radius / Math.sqrt(dx2 * dx2 + dy2 * dy2);
    const endX = center.x + factor2 * dx2;
    const endY = center.y + factor2 * dy2;
    SVG.createPolyline([startX, startY, center.x, center.y, endX, endY], {
        stroke: color
    });

    // check if going from center-corner1 to center-corner2 is counterclockwise
    // set angle parameters in correct sequence

    if ((dx1 * dy2 - dy1 * dx2) > 0) {
        SVG.createArcFill(center.x, center.y, radius, angle1, angle2, {
            fill: color
        });
    } else {
        SVG.createArcFill(center.x, center.y, radius, angle2, angle1, {
            fill: color
        });
    }
}

function drawGeneration(generation) {
    tilesToDraw = drawingGenerations[generation];
    const length = tilesToDraw.length;
    // color for tile
    for (let i = 0; i < length; i++) {
        const tile = tilesToDraw[i];
        const protoTile = protoTiles[tile.name];
        // find color
        let colorIndex = tile.corners[0].color;
        //  tile is vide and not inverted
        // make arc around corner with colorIndex=0
        // thus surface has colorIndex=1
        if (protoTile.isVide) {
            colorIndex = 1;
        }
        if (protoTile.inverted) {
            colorIndex = 1 - colorIndex;
        }
        if (protoTile.colorInverted) {
            colorIndex = 1 - colorIndex;
        }
        tile.color = tileColors[colorIndex];
        tile.decoColor = tileColors[1 - colorIndex];
    }

    if (main.drawFill) {
        if (main.drawStroke) {
            // overprinting to join halves, only if explicit overprinting, do first
            SVG.groupAttributes['stroke-width'] = Math.max(3, main.lineWidth);
            SVG.groupAttributes['stroke-linejoin'] = 'round';
            SVG.groupAttributes['stroke-linecap'] = 'round'; //'butt'
            SVG.groupAttributes.fill = 'none';
            SVG.createGroup(SVG.groupAttributes);
            for (let i = 0; i < length; i++) {
                const tile = tilesToDraw[i];
                const protoTile = protoTiles[tile.name];

                if ('overprint' in protoTile) {
                    SVG.createPolyline(tile.cartesianOverprint, {
                        stroke: tile.color
                    });
                }
            }
            SVG.groupAttributes.stroke = 'none';
            SVG.createGroup(SVG.groupAttributes);
            // fill eventually use border instead of shape for stroke
            for (let i = 0; i < length; i++) {
                const tile = tilesToDraw[i];
                const protoTile = protoTiles[tile.name];
                if ('border' in protoTile) {
                    SVG.createPolygon(tile.cartesianShape, {
                        fill: tile.color
                    });
                } else if ('shape' in protoTile) {
                    SVG.createPolygon(tile.cartesianShape, {
                        fill: tile.color
                    });
                }
            }
        } else {
            // no stroke: use entire shape first for overprinting the gap between fills
            SVG.groupAttributes['stroke-width'] = main.lineWidth;
            SVG.groupAttributes['stroke-linejoin'] = 'round';
            SVG.groupAttributes['stroke-linecap'] = 'round'; //'butt'
            SVG.groupAttributes.fill = 'none';
            SVG.createGroup(SVG.groupAttributes);
            for (let i = 0; i < length; i++) {
                const tile = tilesToDraw[i];
                const protoTile = protoTiles[tile.name];
                if ('shape' in protoTile) {
                    SVG.createPolygon(tile.cartesianShape, {
                        stroke: tile.color
                    });
                }
            }
            // then fill afterwards, avoids that overprint goes into neighboring tiles
            SVG.groupAttributes.stroke = 'none';
            SVG.createGroup(SVG.groupAttributes);
            for (let i = 0; i < length; i++) {
                const tile = tilesToDraw[i];
                const protoTile = protoTiles[tile.name];
                if ('shape' in protoTile) {
                    SVG.createPolygon(tile.cartesianShape, {
                        fill: tile.color
                    });
                }
            }
        }
        //drawing background fill done, now come truchets
        if (main.truchet) {
            var startAngle, endAngle, h, centerX, centerY;
            SVG.groupAttributes['stroke-width'] = main.lineWidth;
            SVG.groupAttributes['stroke-linejoin'] = 'round';
            SVG.groupAttributes['stroke-linecap'] = 'butt'; //'butt'
            SVG.createGroup(SVG.groupAttributes);
            //radius: half a rhombus side (all are equal)
            const fx = corners[0].x;
            const fy = corners[0].y;
            const tx = corners[0].connections[0].x;
            const ty = corners[0].connections[0].y;
            const radius = 0.5 * Math.sqrt((tx - fx) * (tx - fx) + (ty - fy) * (ty - fy));
            for (let i = 0; i < length; i++) {
                const tile = tilesToDraw[i];
                const protoTile = protoTiles[tile.name];
                const tileCorners = tile.corners;
                if (protoTile.isVide) {
                    //  tile is vide and not inverted
                    // make arc around corner with colorIndex=0
                    // look at corner.color
                    // if inverted then around other
                    // tile decoColor is correct.
                    let arcsAtEven = (tileCorners[0].color === 0);
                    if (protoTile.inverted) {
                        arcsAtEven = !arcsAtEven;
                    }
                    if (tileCorners.length == 3) {
                        //half rhombi
                        if (arcsAtEven) {
                            makeArc(tileCorners[0], tileCorners[1], tileCorners[2], radius, tile.decoColor);
                            makeArc(tileCorners[2], tileCorners[1], tileCorners[0], radius, tile.decoColor);
                        } else {
                            // arc fill centered at corner 1
                            makeArc(tileCorners[1], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                        }
                    } else {
                        // full rhombi
                        if (arcsAtEven) {
                            makeArc(tileCorners[0], tileCorners[1], tileCorners[3], radius, tile.decoColor);
                            makeArc(tileCorners[2], tileCorners[1], tileCorners[3], radius, tile.decoColor);
                        } else {
                            makeArc(tileCorners[1], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                            makeArc(tileCorners[3], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                        }
                    }
                } else {
                    if (tileCorners.length == 3) {
                        //half rhombi
                        if (protoTile.inverted) {
                            // inverted means background has color of corner[1]
                            //arc fill tile.decoColor has opposite color, of corner 0 and 2, which are centers
                            makeArc(tileCorners[0], tileCorners[1], tileCorners[2], radius, tile.decoColor);
                            makeArc(tileCorners[2], tileCorners[1], tileCorners[0], radius, tile.decoColor);

                        } else {
                            // arc fill centered at corner 1
                            makeArc(tileCorners[1], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                        }
                    } else if (tileCorners.length == 8) {
                        // octagons, (isVide=false)
                        if (protoTile.inverted) {
                            //arc fill centered at corner 1 3 5 7
                            makeArc(tileCorners[1], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                            makeArc(tileCorners[3], tileCorners[2], tileCorners[4], radius, tile.decoColor);
                            makeArc(tileCorners[5], tileCorners[4], tileCorners[6], radius, tile.decoColor);
                            makeArc(tileCorners[7], tileCorners[6], tileCorners[0], radius, tile.decoColor);
                        } else {
                            //arc fill centered at corner 0 and 2, 4 6
                            makeArc(tileCorners[0], tileCorners[7], tileCorners[1], radius, tile.decoColor);
                            makeArc(tileCorners[2], tileCorners[1], tileCorners[3], radius, tile.decoColor);
                            makeArc(tileCorners[4], tileCorners[3], tileCorners[5], radius, tile.decoColor);
                            makeArc(tileCorners[6], tileCorners[5], tileCorners[7], radius, tile.decoColor);
                        }
                    } else {
                        // full rhombi
                        if (protoTile.inverted) {
                            //arc fill centered at corner 1 and 3
                            makeArc(tileCorners[1], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                            makeArc(tileCorners[3], tileCorners[0], tileCorners[2], radius, tile.decoColor);
                        } else {
                            //arc fill centered at corner 0 and 2
                            makeArc(tileCorners[0], tileCorners[1], tileCorners[3], radius, tile.decoColor);
                            makeArc(tileCorners[2], tileCorners[1], tileCorners[3], radius, tile.decoColor);
                        }
                    }
                }
            }
        }
    }

    if (main.drawStroke) {
        SVG.groupAttributes.stroke = main.lineColor;
        SVG.groupAttributes['stroke-width'] = main.lineWidth;
        SVG.groupAttributes['stroke-linejoin'] = 'round';
        SVG.groupAttributes['stroke-linecap'] = 'round'; //'butt'
        SVG.createGroup(SVG.groupAttributes);
        for (let i = 0; i < length; i++) {
            const tile = tilesToDraw[i];
            const protoTile = protoTiles[tile.name];
            if ('border' in protoTile) {
                SVG.createPolyline(tile.cartesianBorder);
            } else if ('shape' in protoTile) {
                SVG.createPolygon(tile.cartesianShape);
            }
        }
    }
}

builder.drawOutline = function() {
    if ('shape' in protoTiles[initialTile.name]) {
        // draw  border of initial shape
        const protoTile = protoTiles[initialTile.name];
        const shape = protoTile.shape;
        const originX = initialTile.originX;
        const originY = initialTile.originY;
        let size = 1;
        if (main.inflate) {
            size *= Math.pow(inflation, builder.drawGeneration);
        }
        const orientation = initialTile.orientation;
        const cartesianOutline = transformedVectors(initialTile.cartesianShape, orientation, size, originX, originY);
        SVG.groupAttributes.stroke = main.outlineColor;
        SVG.groupAttributes.fill = 'none';
        SVG.groupAttributes['stroke-width'] = main.outlineWidth;
        SVG.groupAttributes['stroke-linejoin'] = 'miter';
        SVG.groupAttributes['stroke-linecap'] = 'round'; //'butt'
        SVG.createGroup(SVG.groupAttributes);
        SVG.createPolygon(cartesianOutline);
    }
};

builder.drawDots = function(generation) {
    console.log('drawdots')
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.createGroup(SVG.groupAttributes);
    const dotColors = ['#ffff00', '#0000ff'];
    const cornersLength = corners.length;
    // draw corners as colored dots
    const fx = corners[0].x;
    const fy = corners[0].y;
    const tx = corners[0].connections[0].x;
    const ty = corners[0].connections[0].y;
    const radius = main.dotSize * Math.sqrt((tx - fx) * (tx - fx) + (ty - fy) * (ty - fy));
    for (let iCorner = 0; iCorner < cornersLength; iCorner++) {
        const corner = corners[iCorner];
        const color = dotColors[corner.color];
        SVG.createCircle(corner.x, corner.y, radius, {
            fill: color
        });
    }
}

builder.drawMarker = function(generation) {
    const tilesToDraw = drawingGenerations[generation];
    const length = tilesToDraw.length;
    SVG.groupAttributes.stroke = main.lineColor;
    SVG.groupAttributes['stroke-width'] = main.lineWidth;
    SVG.groupAttributes.fill = main.markerColor;
    SVG.createGroup(SVG.groupAttributes);
    for (let i = 0; i < length; i++) {
        const tile = tilesToDraw[i];
        if (tile.cartesianMarker) {
            const radius = tile.size * main.markerSize;
            SVG.createCircle(tile.cartesianMarker[0], tile.cartesianMarker[1], radius);
        }
    }
}

builder.draw = function() {
    if (main.background) {
        SVG.groupAttributes.fill = main.backgroundColor;
        SVG.groupAttributes.stroke = 'none';
        SVG.createGroup(SVG.groupAttributes);
        SVG.createBackground();
    }
    makeTwoColors(builder.drawGeneration);

    drawGeneration(builder.drawGeneration);

    // drawing the outline around initial configuration, particularly for subs rules
    if (main.drawInitialStroke) {
        builder.drawOutline();
    }
    if (main.drawDots) {
        builder.drawDots(builder.drawGeneration);
    }
    if (main.drawMarker) {
        builder.drawMarker(builder.drawGeneration);
    }
};
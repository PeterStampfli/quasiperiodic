/* jshint esversion: 6 */

import {
    ParamGui,
    output,
    BooleanButton
}
from "../libgui/modules.js";

const gui = new ParamGui({
    closed: false
});

output.createCanvas(gui, {
    name: 'canvas control',
});
const canvas = output.canvas;
const canvasContext = canvas.getContext('2d');

output.addCoordinateTransform();
output.addCursorposition();
output.setInitialCoordinates(0, 0, 2.2);
output.addGrid();

// parameters for drawing
const rosette = {};
// colors
rosette.lineColor = '#000000';
rosette.lineWidth = 3;

rosette.n = 7;
rosette.itemax = 10;

rosette.tileColor = '#8080ff';
rosette.tileWidth = 7;

const colorController = {
    type: 'color',
    params: rosette,
    onChange: function() {
        draw();
    }
};

const widthController = {
    type: 'number',
    params: rosette,
    min: 0.1,
    onChange: function() {
        draw();
    }
};

gui.add(colorController, {
    property: 'lineColor',
    labelText: 'line'
});

gui.add(widthController, {
    property: 'lineWidth'
});

gui.add(colorController, {
    property: 'tileColor',
    labelText: 'tile'
});

gui.add(widthController, {
    property: 'tileWidth'
});

gui.add({
    type: 'number',
    params: rosette,
    property: 'n',
    step: 1,
    min: 3,
    onChange: function() {
        draw();
    }
});

gui.add({
    type: 'number',
    params: rosette,
    property: 'itemax',
    step: 1,
    min: 0,
    onChange: function() {
        draw();
    }
});


const x = [];
const y = [];
let pattern = [];


function line(i, j) {
    output.canvasContext.beginPath();
    output.canvasContext.setLineDash(pattern);
    output.canvasContext.moveTo(x[i], y[i]);
    output.canvasContext.lineTo(x[j], y[j]);
    canvasContext.stroke();
}

function triangle(i, j, k) {
    output.canvasContext.beginPath();
    output.canvasContext.moveTo(x[i], y[i]);
    output.canvasContext.lineTo(x[j], y[j]);
    output.canvasContext.lineTo(x[k], y[k]);
    canvasContext.fill();
}

function quad(i, j, k, m) {
    output.canvasContext.beginPath();
    output.canvasContext.moveTo(x[i], y[i]);
    output.canvasContext.lineTo(x[j], y[j]);
    output.canvasContext.lineTo(x[k], y[k]);
    output.canvasContext.lineTo(x[m], y[m]);
    output.canvasContext.closePath();
    canvasContext.fill();
    canvasContext.stroke();
}

function A() {
    output.canvasContext.beginPath();
    output.canvasContext.moveTo(x[1], y[1]);
    output.canvasContext.lineTo(x[4], y[4]);
    output.canvasContext.lineTo(0, 2 * y[4] - y[1]);
    output.canvasContext.lineTo(x[5], y[5]);
    output.canvasContext.closePath();
    canvasContext.fill();
    canvasContext.stroke();
}

function B() {
    output.canvasContext.beginPath();
    output.canvasContext.moveTo(x[1], y[1]);
    output.canvasContext.lineTo(x[2], y[2]);
    output.canvasContext.lineTo(0, 2 * y[0] - y[1]);
    output.canvasContext.lineTo(x[0], y[0]);
    output.canvasContext.closePath();
    canvasContext.fill();
    canvasContext.stroke();
}

function C() {
    output.canvasContext.beginPath();
    output.canvasContext.moveTo(x[1], y[1]);
    output.canvasContext.lineTo(x[3], y[3]);
    output.canvasContext.lineTo(0, 2 * y[3] - y[1]);
    output.canvasContext.lineTo(x[6], y[6]);
    output.canvasContext.closePath();
    canvasContext.fill();
    canvasContext.stroke();
}

function draw() {
    output.correctYAxis();
    output.lineRound();
    output.fillCanvasBackgroundColor();
    output.setLineWidth(rosette.lineWidth);
    canvasContext.strokeStyle = rosette.lineColor;
    const angle = 2 * Math.PI / 8;
    const n = 8;
    x.length = 4 * n + 1;
    y.length = 4 * n + 1;

    for (let i = 0; i <= 4 * n; i++) {
        x[i] = Math.cos(angle * (i + 0.5));
        y[i] = Math.sin(angle * (i + 0.5));
    }
    canvasContext.fillStyle = rosette.tileColor;
    output.setLineWidth(rosette.lineWidth);
    canvasContext.setLineDash([]);

    output.canvasContext.beginPath();
    output.canvasContext.moveTo(x[1], y[1]);
    output.canvasContext.lineTo(x[2], y[2]);
    output.canvasContext.lineTo(x[3], y[3]);
    output.canvasContext.lineTo(x[3] + x[1] - x[2], y[4] + x[1] - x[2]);
    output.canvasContext.closePath();
    canvasContext.fill();
    canvasContext.stroke();


    canvasContext.fillStyle = "#99ff99";

    quad(4, 5, 6, 7);

    output.setLineWidth(rosette.tileWidth);
    canvasContext.strokeStyle = rosette.lineqColor;

    const dash = rosette.tileWidth * output.coordinateTransform.totalScale;

    // canvasContext.setLineDash([0.5 * dash, 2 * dash]);
    pattern = [];

    for (let i = 0; i < n; i++) {
        line(i, i + 1);
    }
    output.setLineWidth(rosette.lineWidth);
    pattern = [0.01, 0.03];
    for (let i = 0; i < n; i++) {
        line(i, i + 2);
    }
    pattern = [0.04, 0.05];
    for (let i = 0; i < n; i++) {
        line(i, i + 3);
    }

    pattern = [0.05, 0.06];
    for (let i = 0; i < n; i++) {
        //       line(i, i + 4);
    }
}

output.setDrawMethods(draw);
output.backgroundColorController.setValue('#ffffff');
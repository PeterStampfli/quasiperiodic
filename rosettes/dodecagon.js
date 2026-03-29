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
output.setInitialCoordinates(0, 0, 4.2);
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


const innerX = [];
const innerY = [];
const outerX = [];
const outerY = [];
const outer = Math.sqrt(2 + Math.sqrt(3));
let pattern = [];

function line(ax, ay, bx, by) {
    console.log(ax,ay,bx,by);
    canvasContext.beginPath();
    canvasContext.setLineDash(pattern);
    canvasContext.moveTo(ax, ay);
    canvasContext.lineTo(bx, by);
    canvasContext.stroke();
}


function draw() {
    output.correctYAxis();
    output.lineRound();
    output.fillCanvasBackgroundColor();
    output.setLineWidth(rosette.lineWidth);
    canvasContext.strokeStyle = rosette.lineColor;
    const angle = 2 * Math.PI / 12;


    for (let i = 0; i <= 20; i++) {
        innerX[i] = Math.cos(angle * (i));
        innerY[i] = Math.sin(angle * (i));
        outerX[i] = outer * Math.cos(angle * (i + 0.5));
        outerY[i] = outer * Math.sin(angle * (i + 0.5));
    }

    canvasContext.fillStyle = rosette.tileColor;
    output.setLineWidth(rosette.lineWidth);



    output.setLineWidth(rosette.tileWidth);
    canvasContext.strokeStyle = rosette.lineColor;

    const dash = rosette.tileWidth * output.coordinateTransform.totalScale;

    // canvasContext.setLineDash([0.5 * dash, 2 * dash]);
    pattern = [];

    for (let i=0;i<12;i++){
        line(outerX[i],outerY[i],outerX[i+1],outerY[i+1]);
    }
    for (let i=0;i<12;i+=2){
        line(0,0,innerX[i],innerY[i]);
    }

for (let i=8;i<16;i+=2){
        line(innerX[i],innerY[i],innerX[i+2],innerY[i+2]);
        line(innerX[i],innerY[i],outerX[i],outerY[i]);
        line(innerX[i],innerY[i],outerX[i-1],outerY[i-1]);
}
          line(innerX[4],innerY[4],outerX[3],outerY[3]);
          line(0,0,innerX[5],innerY[5]);
          line(0,0,innerX[7],innerY[7]);

for (let i=4;i<8;i+=1){
        line(innerX[i],innerY[i],outerX[i],outerY[i]);
        line(innerX[i+1],innerY[i+1],outerX[i],outerY[i]);
}

    output.setLineWidth(rosette.lineWidth);
    pattern = [0.01, 0.03];
    

    pattern = [0.04, 0.05];
    
    pattern = [0.05, 0.06];
    
}

output.setDrawMethods(draw);
output.backgroundColorController.setValue('#ffffff');
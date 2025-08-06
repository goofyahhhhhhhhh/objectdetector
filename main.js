img = "";
status='';
objects = [];

function preload(){
    img = loadImage("dog_cat.jpg");
}

function setup(){
    canvas = createCanvas(640, 420);
    canvas.center();
    //objectDetector=ml5.objectDetector('cocossd'. modalLoaded);
    document.getElementById("status").innerHTML = "StatuS : Detecting objects";
}

function draw(){
    image(img, 0, 0, 640, 420);
    if(status!=""){
      for(i = 0; i<objects.length; i++){
        document.getElementById("status").innerHTML = "StatuS : Object(s) Detected";
        fill("#FF0000");
        percent = floor(objects[i].confidence*100);
        text(objects[i].label+percent+"%", objects[i].x+15, objects[i].y+15);
        text("Dog", 45, 75);
        noFill();
        stroke("#FF0000");
        rect(objects[i].x, objects[i].y, objects[i].width, objects[i].height);
      }
    }


    /*fill("#FF0000");
    text("Cat", 320, 120);
    noFill();
    stroke("#FF0000");
    rect(300, 90, 275, 320);*/
}

function modalLoaded(){
    console.log("modal is loaded");
    status = true;
    objectDetector.detect(img, gotResult);
}

function gotResult(error, results){
    if (error==true){
        console.error(error);
    }
    else{
        console.log(results);
        objects = results;
    }
}
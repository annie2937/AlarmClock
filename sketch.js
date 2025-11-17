let hours;
let minutes;
let seconds;
let setButton;
let stopButton;

let alarms = [];
let alarmSound;

function preload() {
  alarmSound = loadSound('happythings.mp3');
}

function setup() {
  createCanvas(400, 400);
  textSize(20);

  hours = createInput().attribute("placeholder", "시");
  hours.position(100, 100);

  minutes = createInput().attribute("placeholder", "분");
  minutes.position(100, 130);

  seconds = createInput().attribute("placeholder", "초");
  seconds.position(100, 160);

  setButton = createButton('입력');
  setButton.position(150, 200);
  setButton.mousePressed(setTime);

  stopButton = createButton('알람 끄기');
  stopButton.position(150, 240);
  stopButton.mousePressed(stopAlarm);
  stopButton.hide();
}

function draw() {
  background(220);

  let h = hour();
  let m = minute();
  let s = second();

  fill(0);
  text("현재 시각: " + h + "시 " + m + "분 " + s + "초", 90, 50);

  checkAlarms(h, m, s);

  if (!alarmSound.isPlaying()) {
    stopButton.hide();
  }

  fill(0);
  text("다음 알람:", 40, 290);

  if (alarms.length === 0) {
    text("없음", 40, 320);
  } else {
    for (let i = 0; i < alarms.length; i++) {
      let a = alarms[i];
      let line =
        nf(a.h, 2) + "시 " +
        nf(a.m, 2) + "분 " +
        nf(a.s, 2) + "초";
      text(line, 40, 320 + i * 20);
    }
  }
}

function setTime() {
  let h = int(hours.value());
  let m = int(minutes.value());
  let s = int(seconds.value());

  alarms.push({ h: h, m: m, s: s });
  console.log(h, "시", m, "분", s, "초");

  hours.value("");
  minutes.value("");
  seconds.value("");

  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
  }
}

function checkAlarms(h, m, s) {
  for (let i = alarms.length - 1; i >= 0; i--) {
    let a = alarms[i];

    if (a.h === h && a.m === m && a.s === s) {
      console.log("알람 울림:", a);

      if (getAudioContext().state !== 'running') {
        getAudioContext().resume();
      }

      alarmSound.stop();
      alarmSound.play();

      stopButton.show();

      alarms.splice(i, 1);
    }
  }
}

function stopAlarm() {
  if (alarmSound.isPlaying()) {
    alarmSound.stop();
  }

  alarms = [];
  stopButton.hide();
}

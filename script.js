const video = document.getElementById("video");

// Blur settings
let blur = 50;
let maxBlur = 80;
let minBlur = 0;

// Time tracking
let clearUntil = 0;

// Apply initial blur
document.documentElement.style.setProperty("--blur", blur + "px");

// Start camera
navigator.mediaDevices.getUserMedia({
  video: true,
  audio: true
}).then(stream => {
  video.srcObject = stream;
}).catch(err => {
  alert("Camera/Mic permission needed.");
  console.error(err);
});

// Animate blur loop
function animate() {
  const now = Date.now();

  if (now < clearUntil) {
    // Become clear when phrase detected
    blur -= 2;
  } else {
    // Slowly blur over time
    blur += 0.3;
  }

  // Clamp values
  blur = Math.max(minBlur, Math.min(maxBlur, blur));

  document.documentElement.style.setProperty("--blur", blur + "px");

  requestAnimationFrame(animate);
}

animate();

// Speech recognition
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  const recognition = new SpeechRecognition();

  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

  recognition.onresult = (event) => {
    let transcript = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript.toLowerCase();
    }

    console.log("Heard:", transcript);

    if (transcript.includes("remember me")) {
      // Clear for 5 seconds
      clearUntil = Date.now() + 5000;
    }
  };

  recognition.onend = () => recognition.start();
  recognition.start();

} else {
  alert("Use Google Chrome for speech recognition.");
}

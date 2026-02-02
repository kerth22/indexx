let selections = {
  order: null,
  adjustSweetness: null,
  sweetness: null,
  water: null,
  ice: null,
  payment: null
};

let orderNumber = Math.floor(Math.random() * 900) + 100;
let currentStep = 1;
let timerInterval;
let timeRemaining = 30;

const confirmBtn = document.getElementById('confirmBtn');
const payBtn = document.getElementById('payBtn');
const paymentStatus = document.getElementById('paymentStatus');

function updateStepIndicator(step) {
  for (let i = 1; i <= 3; i++) {
    const stepEl = document.getElementById('step' + i);
    if (i < step) {
      stepEl.classList.add('completed');
      stepEl.classList.remove('active');
    } else if (i === step) {
      stepEl.classList.add('active');
      stepEl.classList.remove('completed');
    } else {
      stepEl.classList.remove('active', 'completed');
    }
  }
}

function selectOrder(element, order) {
  document.querySelectorAll('#orderGroup button').forEach(b => b.classList.remove('selected'));
  element.classList.add('selected');
  selections.order = order;
  
  currentStep = 2;
  updateStepIndicator(2);
  document.getElementById('adjustSweetnessGroup').classList.add('active-option');
  
  updatePreview();
  checkConfirmButton();
}

function selectAdjustSweetness(element, choice) {
  document.querySelectorAll('#adjustSweetnessGroup button').forEach(b => b.classList.remove('selected'));
  element.classList.add('selected');
  selections.adjustSweetness = choice;
  
  if (choice === 'Yes') {
    currentStep = 2;
    updateStepIndicator(2);
    document.getElementById('sweetnessGroup').classList.add('active-option');
    document.getElementById('iceGroup').classList.remove('active-option');
    selections.sweetness = null;
    selections.water = null;
    selections.ice = null;
    document.querySelectorAll('#sweetnessGroup button, #iceGroup button').forEach(b => b.classList.remove('selected'));
  } else {
    currentStep = 3;
    updateStepIndicator(3);
    document.getElementById('sweetnessGroup').classList.remove('active-option');
    document.getElementById('iceGroup').classList.add('active-option');
    selections.sweetness = 'Medium';
    selections.water = 'No';
    selections.ice = null;
    document.querySelectorAll('#iceGroup button').forEach(b => b.classList.remove('selected'));
  }
  
  updatePreview();
  checkConfirmButton();
}

function selectSweetness(element, level) {
  document.querySelectorAll('#sweetnessGroup button').forEach(b => b.classList.remove('selected'));
  element.classList.add('selected');
  selections.sweetness = level;
  
  // Automatically set water based on sweetness level
  if (level === 'Low') {
    selections.water = 'Yes';
  } else if (level === 'Medium') {
    selections.water = 'No';
  }
  
  currentStep = 3;
  updateStepIndicator(3);
  document.getElementById('iceGroup').classList.add('active-option');
  
  updatePreview();
  checkConfirmButton();
}

function selectWater(element, choice) {
  document.querySelectorAll('#waterGroup button').forEach(b => b.classList.remove('selected'));
  element.classList.add('selected');
  selections.water = choice;
  
  currentStep = 4;
  updateStepIndicator(4);
  document.getElementById('iceGroup').classList.add('active-option');
  
  updatePreview();
  checkConfirmButton();
}

function selectIce(element, choice) {
  document.querySelectorAll('#iceGroup button').forEach(b => b.classList.remove('selected'));
  element.classList.add('selected');
  selections.ice = choice;
  
  updatePreview();
  checkConfirmButton();
}

function updatePreview() {
  const liquid = document.getElementById('previewLiquid');
  const ice = document.getElementById('previewIce');
  const details = document.getElementById('previewText');
  
  let detailsHTML = '';
  
  if (selections.order) {
    detailsHTML += '✓ Order selected<br>';
  }
  
  if (selections.adjustSweetness === 'Yes' && selections.sweetness) {
    liquid.className = 'preview-liquid ' + selections.sweetness.toLowerCase();
    detailsHTML += `✓ Sweetness: ${selections.sweetness}<br>`;
  } else if (selections.adjustSweetness === 'No') {
    liquid.className = 'preview-liquid medium';
    detailsHTML += '✓ Standard sweetness<br>';
  }
  
  if (selections.water === 'Yes') {
    liquid.classList.add('with-water');
    detailsHTML += '✓ With water<br>';
  } else if (selections.water === 'No') {
    detailsHTML += '✓ No water<br>';
  }
  
  if (selections.ice === 'Yes') {
    ice.classList.add('show');
    detailsHTML += '✓ With ice';
  } else if (selections.ice === 'No') {
    ice.classList.remove('show');
    detailsHTML += '✓ No ice';
  }
  
  if (detailsHTML === '') {
    detailsHTML = 'Select options to customize';
  }
  
  details.innerHTML = detailsHTML;
}

function checkConfirmButton() {
  if (selections.order && selections.adjustSweetness) {
    if (selections.adjustSweetness === 'Yes') {
      if (selections.sweetness && selections.ice) {
        confirmBtn.disabled = false;
      } else {
        confirmBtn.disabled = true;
      }
    } else {
      if (selections.ice) {
        confirmBtn.disabled = false;
      } else {
        confirmBtn.disabled = true;
      }
    }
  } else {
    confirmBtn.disabled = true;
  }
}

function showSummary() {
  const summary = document.getElementById('summaryContent');
  let summaryHTML = '<h3 style="color: white; margin-bottom: 20px;">Your Order</h3>';
  
  summaryHTML += `<div class="order-summary-item"><span>Fresh Sugarcane Juice</span><span>₱100</span></div>`;
  summaryHTML += `<div class="order-summary-item"><span>Adjust Sweetness:</span><span>${selections.adjustSweetness}</span></div>`;
  
  if (selections.adjustSweetness === 'Yes') {
    summaryHTML += `<div class="order-summary-item"><span>Sweetness Level:</span><span>${selections.sweetness}</span></div>`;
    summaryHTML += `<div class="order-summary-item"><span>Water:</span><span>${selections.water}</span></div>`;
  }
  
  summaryHTML += `<div class="order-summary-item"><span>Ice:</span><span>${selections.ice}</span></div>`;
  summaryHTML += `<div class="order-summary-item" style="border-top: 2px solid white; margin-top: 10px; padding-top: 20px; font-size: 24px; font-weight: bold;"><span>Total:</span><span>₱100</span></div>`;
  
  summary.innerHTML = summaryHTML;
  nextScreen('summary');
}

function selectPayment(element, method) {
  document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
  element.classList.add('selected');
  selections.payment = method;
  payBtn.disabled = false;
}

function processPayment() {
  payBtn.disabled = true;
  document.getElementById('paymentSpinner').classList.add('active');
  paymentStatus.innerText = `Processing ${selections.payment} payment...`;
  
  setTimeout(() => {
    document.getElementById('paymentSpinner').classList.remove('active');
    paymentStatus.innerText = "Payment successful! ✔";
    playSound('success');
    setTimeout(startProcessing, 1500);
  }, 2500);
}

function startProcessing() {
  nextScreen('processing');
  
  // Start countdown timer
  timeRemaining = 30;
  updateTimer();
  timerInterval = setInterval(() => {
    timeRemaining--;
    updateTimer();
    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
    }
  }, 1000);

  const cup = document.querySelector('.cup');
  const juiceStream = document.querySelector('.juice-stream');
  const waterStream = document.querySelector('.water-stream');
  const liquidFill = document.querySelector('.liquid-fill');
  const ice = document.querySelectorAll('.ice');
  const text = document.getElementById('processText');
  const progressBar = document.getElementById('progressBar');

  // Reset animations
  cup.className = "cup";
  juiceStream.className = "juice-stream";
  waterStream.className = "water-stream";
  liquidFill.className = "liquid-fill";
  ice.forEach(i => i.className = i.classList.contains('ice1') ? 'ice ice1' : 
                                 i.classList.contains('ice2') ? 'ice ice2' : 'ice ice3');
  progressBar.style.width = '0%';

  const steps = [
    { time: 0, progress: 10, text: "Dispensing cup..." },
    { time: 500, progress: 20, action: () => cup.classList.add('drop') },
    { time: 2000, progress: 35, text: "Extracting fresh sugarcane..." },
    { time: 3500, progress: 50, text: "Pouring juice...", action: () => {
      juiceStream.classList.add('flow');
      setTimeout(() => liquidFill.style.display = 'block', 500);
    }},
    { time: 5000, progress: 65, text: selections.water === "Yes" ? "Adding water..." : "Skipping water...", 
      action: () => selections.water === "Yes" && waterStream.classList.add('flow') },
    { time: 6500, progress: 80, text: selections.ice === "Yes" ? "Adding ice cubes..." : "Skipping ice...",
      action: () => selections.ice === "Yes" && ice.forEach(i => i.classList.add('drop')) },
    { time: 7500, progress: 90, text: "Finalizing..." },
    { time: 8500, progress: 100, text: "Almost ready!" }
  ];

  steps.forEach(step => {
    setTimeout(() => {
      if (step.text) text.innerText = step.text;
      if (step.progress) progressBar.style.width = step.progress + '%';
      if (step.action) step.action();
      if (step.progress === 100) {
        playSound('complete');
        clearInterval(timerInterval);
        setTimeout(() => {
          nextScreen('done');
        }, 1000);
      }
    }, step.time);
  });
}

function updateTimer() {
  document.getElementById('timerDisplay').innerText = `${timeRemaining}s`;
}

function playSound(type) {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = type === 'success' ? 800 : 600;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  } catch (e) {
    console.log('Audio not supported');
  }
}

function cancelOrder() {
  if (confirm('Are you sure you want to cancel this order?')) {
    playSound('cancel');
    resetMachine();
  }
}

function nextScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function resetMachine() {
  selections = { order: null, adjustSweetness: null, sweetness: null, water: null, ice: null, payment: null };
  orderNumber = Math.floor(Math.random() * 900) + 100;
  currentStep = 1;
  
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  
  document.querySelectorAll('button').forEach(b => b.classList.remove('selected'));
  document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
  
  // Reset option groups
  document.querySelectorAll('.option-group').forEach(g => g.classList.remove('active-option'));
  document.getElementById('orderGroup').classList.add('active-option');
  
  // Reset preview
  document.getElementById('previewLiquid').className = 'preview-liquid';
  document.getElementById('previewIce').classList.remove('show');
  document.getElementById('previewText').innerHTML = 'Select options to customize';
  
  confirmBtn.disabled = true;
  payBtn.disabled = true;
  paymentStatus.innerText = "";
  document.getElementById('progressBar').style.width = '0%';
  
  updateStepIndicator(1);
  nextScreen('welcome');
}
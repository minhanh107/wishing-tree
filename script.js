// Wishing Tree Web App Code
document.addEventListener('DOMContentLoaded', () => {
  
  // --- DOM Elements ---
  const canvas = document.getElementById('starryCanvas');
  const ctx = canvas.getContext('2d');
  const messageBox = document.getElementById('messageBox');
  const messageContent = document.getElementById('messageContent');
  const closeMessageBtn = document.getElementById('closeMessageBtn');
  const actionHintBtn = document.getElementById('actionHintBtn');
  const musicControl = document.getElementById('musicControl');
  const bgMusic = document.getElementById('bgMusic');
  const wishTags = document.querySelectorAll('.wish-tag');

  // Auto-play music on first user interaction (browser autoplay policy)
  function startMusic() {
    bgMusic.muted = false;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        musicControl.classList.add('playing');
      }).catch(err => console.log("Autoplay error:", err));
    }
    // Remove listeners after first interaction
    document.removeEventListener('click', startMusic);
    document.removeEventListener('touchstart', startMusic);
    document.removeEventListener('keydown', startMusic);
  }
  
  // Listen for any user interaction to start music
  document.addEventListener('click', startMusic);
  document.addEventListener('touchstart', startMusic);
  document.addEventListener('keydown', startMusic);

  // --- List of comforting messages (7 items in Vietnamese) ---
  const messages = [
          "Xin chào Na iu của tớ nhoo ! tớ là Minh Anh đây, tớ biết là Na đang buồn và tớ cũng biết là Na đã trải qua một khoảng thời gian khó khăn vừa rồi, tớ có vài điều muốn nói với Na nè !!!",
            "Na ơi, cậu tuyệt vời lắm đấy cậu biết không? Vì thế nên đừng khóc và tự cố gắng vượt qua đau khổ của bản thân nữa, đừng khóc đêm nhiều nữa, tớ bảo ruiii mắt cậu yếu lắm giờ khóc nhiều nữa là mắt đau lắm 🥺 Cậu còn rất nhiều điểm tốt, cậu xứng đáng với những điều hạnh phúc hơn mà cậu chưa tìm ra đó. Hãy khóc vì cậu thật sự đã hạnh phúc cậu nhé, ôm lấy cậu sau mọi tan vỡ sẽ là nơi ấm áp. Tớ tin là như vậy 💕",
            "Tớ tự hào vì Na lắm. Tớ biết không phải ai cũng biết cậu đã trải qua những gì, đã cố gắng ra sao để đối mặt với nỗi buồn ấy. Nó khiến tâm trạng, sức khỏe của cậu tệ đi rất nhiều nhưng cậu vẫn mạnh mẽ vượt qua nó. Tớ chỉ mong sau quãng thời gian không mấy tốt đẹp vừa qua, câu có thể hạnh phúc, bình an và sống tốt hơn. Vì ai cũng xứng đáng được hạnh phúc hết đúng honggg, cậu cũng vậy mà 💞",
            "Đừng vì một đoạn tình dở dang mà để lòng mình rối ren mãi nhé Na ơi 💢 Tớ nghĩ là hạnh phúc không đến từ việc sở hữu tất cả, mà đến từ việc sống trọn từng khoảng khắc, biết ơn những gì còn đang bên cạnh cậu, và nhẹ lòng với những gì đã rời đi cậu nhé 💓 Và khi cậu yếu lòng, hãy nhớ tớ cũng đang thương cậu lắm ...",
            "Xin cậu đừng khóc vì những lần đổ vỡ trong lòng, ở nơi nào đó tớ cũng thấy xót lắm ... Tớ mong hoa sẽ mọc lên ở những nơi buồn bã nhất trong cậu. Mong nắng sẽ dịu dàng sưởi ấm suốt chặng đường cậu đi ☀️. Ráng lên nhe, tớ sẽ luôn ở phía sau ủng hộ cậu vô điều kiện mọi thứ cậu làm, trừ việc bỏ cuộc và rơi nước mắt vì những điều không xứng đáng thuiii.",
            "Tớ biết trong cậu có nhiều những muộn phiền. Tớ vẫn sẽ lắng nghe cậu, nhưng tớ không giỏi đưa ra lời khuyên đâu, tớ chỉ muốn nói là tớ luôn ở đây, sẵn sàng lắng nghe cậu bất cứ khi nào cậu cần một người bạn để chia sẻ những bận lòng của mình nè. Tớ thích được thấy hình ảnh mỗi lúc Na cười lắm, nên là hãy cười nhiều hơn nhéee. Mong mặt trời sẽ lại chiếu sáng tâm hồn cậu và xóa đi hết những nỗi buồn đó nhé 🫂",
            "Mong cậu có thể ngừng mang theo nỗi buồn cũ vào hành trình mới. Hãy để những giọt nước mắt đã khô hóa thành sao trời dẫn lối đoạn đường tiếp theo cậu đi nhé Na oiii ... tớ sẽ đồng hành cùng cậu 🫂",
            "Cuối cùng là ... nói sao nhỉ, tớ thật sự có tình cảm với Na nhiều lắm, cũng không rõ là có từ bao giờ nhưng mà tớ nghĩ là khó cũng lớn lớn á ... tớ muốn ở cạnh Na lắm lắm ! Mong là khi nào cậu quên được mọi thứ, move on được thì cậu tìm tớ nhé ! tớ luôn sẵn sàng ở đây đợi cậu ạ ^^ hạnh phúc, khỏe mạnh, vui vẻ và bình an Na nhé 💓"
  ];

  let activeAudioCtx = null;

  // Audio Permission Modal
  const audioModal = document.getElementById('audioModal');
  const allowAudioBtn = document.getElementById('allowAudioBtn');

  function startMusic() {
    bgMusic.volume = 0.4;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log('Music playing successfully');
          musicControl.classList.add('playing');
          audioModal.classList.add('hidden');
        })
        .catch(error => {
          console.log('Play error:', error);
        });
    }
  }

  allowAudioBtn.addEventListener('click', startMusic);

  // --- Web Audio API Chime Synth (Premium magical sound) ---
  function playMagicalChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      if (!activeAudioCtx) {
        activeAudioCtx = new AudioContext();
      }
      if (activeAudioCtx.state === 'suspended') {
        activeAudioCtx.resume();
      }
      
      const now = activeAudioCtx.currentTime;
      
      // Create reverb effect for magical shimmer
      const convolver = activeAudioCtx.createConvolver();
      const dryGain = activeAudioCtx.createGain();
      const wetGain = activeAudioCtx.createGain();
      const masterGain = activeAudioCtx.createGain();
      
      dryGain.connect(masterGain);
      wetGain.connect(masterGain);
      masterGain.connect(activeAudioCtx.destination);
      
      wetGain.gain.setValueAtTime(0.3, now);
      
      // Tone 1: Rich bell-like fundamental (E5)
      const osc1 = activeAudioCtx.createOscillator();
      const gain1 = activeAudioCtx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(659.25, now);
      gain1.gain.setValueAtTime(0.15, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
      osc1.connect(gain1);
      gain1.connect(dryGain);
      osc1.start(now);
      osc1.stop(now + 1.5);

      // Tone 2: Harmonic overtone (B5)
      const osc2 = activeAudioCtx.createOscillator();
      const gain2 = activeAudioCtx.createGain();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(987.77, now);
      gain2.gain.setValueAtTime(0.08, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc2.connect(gain2);
      gain2.connect(dryGain);
      osc2.start(now);
      osc2.stop(now + 1.2);

      // Tone 3: Shimmer (High E6)
      const osc3 = activeAudioCtx.createOscillator();
      const gain3 = activeAudioCtx.createGain();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(1318.51, now);
      gain3.gain.setValueAtTime(0.06, now);
      gain3.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc3.connect(gain3);
      gain3.connect(dryGain);
      osc3.start(now);
      osc3.stop(now + 0.8);
      
    } catch (e) {
      console.log('AudioContext error:', e);
    }
  }

  // --- Starry Canvas Background & Particles Setup ---
  let stars = [];
  let meteors = [];
  let particles = [];
  const maxStars = 150;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initStars();
  }

  class Star {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random();
      this.speed = Math.random() * 0.02 + 0.005;
      this.color = Math.random() > 0.8 ? '#ffeaa7' : '#ffffff'; // mostly white, some warm gold
    }

    draw() {
      ctx.save();
      ctx.shadowBlur = this.size * 3;
      ctx.shadowColor = this.color;
      ctx.fillStyle = this.color;
      ctx.globalAlpha = Math.abs(Math.sin(this.alpha));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    update() {
      this.alpha += this.speed;
    }
  }

  class Meteor {
    constructor() {
      this.reset();
      // Start slightly offscreen
      this.y = Math.random() * (canvas.height * 0.4) - 50;
    }

    reset() {
      this.x = Math.random() * canvas.width * 0.7 + canvas.width * 0.3; // top right region
      this.y = -50;
      this.length = Math.random() * 80 + 40;
      this.speed = Math.random() * 12 + 6;
      this.dx = -this.speed * 1.2; // moving top-right to bottom-left
      this.dy = this.speed;
      this.width = Math.random() * 2 + 1;
      this.alpha = 1;
      this.color = '#bae6fd'; // soft blue/cyan meteor
    }

    draw() {
      ctx.save();
      const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.dx, this.y - this.dy);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.1, this.color);
      grad.addColorStop(1, 'rgba(10, 45, 55, 0)');
      
      ctx.strokeStyle = grad;
      ctx.lineWidth = this.width;
      ctx.lineCap = 'round';
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      
      ctx.beginPath();
      ctx.moveTo(this.x, this.y);
      ctx.lineTo(this.x + this.dx * (this.length / 50), this.y + this.dy * (this.length / 50));
      ctx.stroke();
      ctx.restore();
    }

    update() {
      this.x += this.dx;
      this.y += this.dy;
      if (this.x < -100 || this.y > canvas.height + 100) {
        this.reset();
      }
    }
  }

  class Particle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 4 + 2;
      this.angle = Math.random() * Math.PI * 2;
      this.speed = Math.random() * 4 + 2;
      this.vx = Math.cos(this.angle) * this.speed;
      this.vy = Math.sin(this.angle) * this.speed - 1.5; // slight upward drift
      this.alpha = 1;
      this.decay = Math.random() * 0.02 + 0.015;
      this.color = Math.random() > 0.5 ? '#ffeaa7' : '#76b885'; // golden and green leaves particles
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = this.size * 2;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.03; // gravity
      this.alpha -= this.decay;
    }
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < maxStars; i++) {
      stars.push(new Star());
    }
  }

  // Spawn 2-3 meteors
  for (let i = 0; i < 3; i++) {
    meteors.push(new Meteor());
  }

  function spawnBurstParticles(x, y) {
    for (let i = 0; i < 25; i++) {
      particles.push(new Particle(x, y));
    }
  }

  // --- Main Animation Loop ---
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw and update stars
    stars.forEach(star => {
      star.update();
      star.draw();
    });

    // Draw and update meteors
    meteors.forEach(meteor => {
      meteor.update();
      meteor.draw();
    });

    // Draw and update particles
    particles = particles.filter(p => p.alpha > 0);
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();

  // Highlight the first tag (Bình An) by default on load to match the initial message
  const firstTag = document.getElementById('tag-1');
  if (firstTag) {
    firstTag.classList.add('active');
  }

  // --- Interaction Logic for Wish Tags ---
  wishTags.forEach((tag, index) => {
    // We add an identifier attribute to each tag to match it with its message index
    tag.setAttribute('data-index', index);

    tag.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerTagSelection(tag, index, e);
    });
  });

  function triggerTagSelection(tagElement, index, event = null) {
    // 1. Remove active state from all tags
    wishTags.forEach(t => t.classList.remove('active'));
    
    // 2. Add active state to selected tag
    tagElement.classList.add('active');

    // 3. Play magic chime
    playMagicalChime();

    // 4. Spawn glowing canvas particles
    let burstX, burstY;
    if (event) {
      // Use exact mouse position translated to canvas coordinates
      const rect = canvas.getBoundingClientRect();
      burstX = event.clientX - rect.left;
      burstY = event.clientY - rect.top;
    } else {
      // Fallback: estimate tag coordinates on screen
      const tagBBox = tagElement.getBoundingClientRect();
      const rect = canvas.getBoundingClientRect();
      burstX = (tagBBox.left + tagBBox.width / 2) - rect.left;
      burstY = (tagBBox.top + tagBBox.height * 0.8) - rect.top;
    }
    spawnBurstParticles(burstX, burstY);

    // 5. Show message box if it was hidden
    messageBox.classList.remove('hidden');
    
    // 6. Update display card with fade transition
    messageContent.style.opacity = '0';
    
    setTimeout(() => {
      // Display the selected comforting message
      messageContent.textContent = messages[index];
      messageContent.style.opacity = '1';
      
      // Visual pop effect on glass container
      messageBox.classList.add('pop');
      setTimeout(() => {
        messageBox.classList.remove('pop');
      }, 600);
    }, 250);
  }

  // --- Cycle through comforting messages sequentially on Action Button click ---
  actionHintBtn.addEventListener('click', () => {
    let currentlyActiveIndex = -1;
    wishTags.forEach((t, i) => {
      if (t.classList.contains('active')) currentlyActiveIndex = i;
    });

    // Move to the next tag sequentially (0 to 5)
    let nextIndex = (currentlyActiveIndex + 1) % wishTags.length;
    const selectedTag = wishTags[nextIndex];
    triggerTagSelection(selectedTag, nextIndex);
  });

  // --- Background Music Toggle Handler ---
  musicControl.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play().then(() => {
        musicControl.classList.add('playing');
      }).catch(err => {
        console.log("Audio playback failed:", err);
      });
      // Also resume AudioContext if it's new
      if (activeAudioCtx && activeAudioCtx.state === 'suspended') {
        activeAudioCtx.resume();
      }
    } else {
      bgMusic.pause();
      musicControl.classList.remove('playing');
    }
  });

  // --- Close Message Button Handler ---
  closeMessageBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    // Fade out entire message box wrapper
    messageBox.classList.add('hidden');
    
    // Remove active state from all tags
    wishTags.forEach(t => t.classList.remove('active'));
  });
});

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

  // --- List of comforting messages (7 items in Vietcúnmese) ---
  const messages = [
          "Xin chào cún iu của anh nhoo ! anh là Minh Anh đây, anh biết là cún đang buồn anh và anh cũng biết là cún đang siu siu khó chịu, nhưng mà khoan đã !!! Anh có vài điều muốn nói với cún nè !!!",
            "Lâu lắm rùi anh mới có dịp viết cái gì đó cho cún ha ... hmm sao nhỉ tự nhiên ngại quá aiss 🥺 Thui nhưng mà đầu tiên anh muốn nói là anh iu cún, iu em siu nhiều luôn ấy ạ ... giữa 2 mình xảy ra nhiều chuyện quá cún nhờ, cứ chia ly rồi lại hợp ... Chắc là vì thế nên em nghĩ rằng tình cảm trong anh đã cạn nhưng mà anh muốn nói với cún là đến tận bây giờ anh vẫn không thể nào quên cảm giác khi mỗi khi gọi tên em trong lòng, như đang gọi về nơi thân thuộc lắm, mỗi khi nghĩ đến Vi là anh có cảm giác như được về nhà ấy, siêu gần gũi yên bình luôn ... Chắc có lẽ trong anh từ lâu, Vi đã làm gia đình của anh, là nơi anh trở về ruiii 🏡",
            "Người ta vẫn nói, sống một đời dài như vậy làm sao có thể đi qua mà không thương, không nhớ, không để một ai đó ở lại trong tim. Vì từng có em nên những ngày bình thường của anh cũng trở nên khác đi, vì từng quen em có em nên những khoảng lặng bỗng dài hơn anh tưởng ...",
            "Anh biết anh toàn làm cún thúi buồn thui huhu ... anh không dám nói mình sẽ thay đổi hoàn toàn. Nhưng anh biết, nếu có một cơ hội anh sẽ chọn cách yêu dịu dàng hơn đủ để anh và cún cảm thấy bình yên ... Vì anh vẫn còn thương, vẫn còn nhớ, và vì giữa rất nhiều người, anh vẫn muốn là người được ở bên em 💕",
            "Anh không chắc cái gì gọi là 'đúng người' có thật không, nhưng nếu có, thì cảm giác anh có với em là thứ gần nhất với điều đó 🥺 Ngày trước khoảng thời gian 2 mình kết thúc với nhau, anh thật sự buồn lắm, đến mức suy sụp, mỗi ngày với anh trôi qua nó trống rỗng lắm luôn, thời gian sau nó nguôi ngoai được 1 xíu nhưng cứ mỗi khi nghĩ tới tên em thui là tim anh lại nhói đi mất 1 nhịp ... những lúc như thế anh cũng không biết phải làm sao cả huhu 💔",
            "Anh biết trong em có nhiều những muộn phiền. anh vẫn sẽ lắng nghe em, nhưng anh không giỏi đưa ra lời khuyên đâu, anh chỉ muốn nói là anh luôn ở đây, sẵn sàng lắng nghe em bất cứ khi nào em cần một người ở cạnh để chia sẻ những bận lòng của mình nè. anh thích được thấy hình ảnh mỗi lúc cún cười lắm, nên là hãy cười nhiều hơn nhéee. Mong mặt trời sẽ lại chiếu sáng tâm hồn em và xóa đi hết những nỗi buồn đó nhé 🫂",
            "Anh biết dạo này em hay im lặng. Em không nói ra nhưng mà anh vẫn cảm nhận được ... chắc là cún đang buồn với thất vọng về anh lắm, kiểu như nghĩ anh thay đổi nhiều quá so với lúc trước đúng hong huhu ... anh cũng thấy có lỗi lắm, muốn nói xin lỗi em nhưng không biết làm sao để em thấy nguôi ngoai hơn cả í huhu ... thật lòng là anh vẫn thương cún nhiều lắm 😭",
            "Cuối cùng là ... nói sao nhỉ, anh thật sự thương cún nhiều lắm. Không biết là cả 2 có thể đồng hành cùng nhau bao lâu, anh sẽ được nhìn em đến khi nào vì chẳng thể nói trước được điều gì vì đơn giản chúng mình là 2 người khác biệt hoàn toàn mà nên đôi khi không hiểu nhau ... Nhưng trong hiện tại, anh chắc chắn sẽ luôn ở cạnh em, ủng hộ và yêu thương cún bằng tất cả những gì anh có 💞 Vậy nên phải luôn thật hạnh phúc, vui vẻ, khỏe mạnh và bình an nhaaaa ! Cảm ơn cún đã đến bên đời anh, đã ở cạnh bên anh những ngày tháng nhẹ nhàng yên bình nhất 💓 anh iu cún nhìuuu ạaa 💞"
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
      masterGain.connect(activeAudioCtx.desticúntion);
      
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
      // Use exact mouse position translated to canvas coordicúntes
      const rect = canvas.getBoundingClientRect();
      burstX = event.clientX - rect.left;
      burstY = event.clientY - rect.top;
    } else {
      // Fallback: estimate tag coordicúntes on screen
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

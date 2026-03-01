const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let heartPoints = [];
let angleX = 0;
let angleY = 0;
const text = "iloveyou";

function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    heartPoints = [];
    
    // Reduced points from 400 to 120 for better readability
    for (let i = 0; i < 115; i++) {
        const t = (i / 115) * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        heartPoints.push({ x, y, z: Math.sin(t) * 5 });
    }
}

function draw() {
    // Solid background with no trail to keep text sharp and readable
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const scale = Math.min(width, height) / 45;

    // Significantly slowed down rotation speeds
    angleY += 0.008; 
    angleX += 0.005;

    heartPoints.forEach((p) => {
        // 3D Rotation
        let x1 = p.x * Math.cos(angleY) - p.z * Math.sin(angleY);
        let z1 = p.x * Math.sin(angleY) + p.z * Math.cos(angleY);
        
        let y2 = p.y * Math.cos(angleX) - z1 * Math.sin(angleX);
        let z2 = p.y * Math.sin(angleX) + z1 * Math.cos(angleX);

        // Perspective
        const depth = 1 / (1 - z2 / 60);
        const drawX = centerX + x1 * scale * depth;
        const drawY = centerY + y2 * scale * depth;

        // Opacity based on depth (back is dimmer)
        const alpha = Math.max(0.2, (z2 + 20) / 40);
        ctx.fillStyle = `rgba(255, 40, 80, ${alpha})`;
        
        // Slightly larger font for readability
        ctx.font = `bold ${Math.floor(14 * depth)}px Arial`;
        
        ctx.fillText(text, drawX, drawY);
    });

    requestAnimationFrame(draw);
}

window.addEventListener('resize', init);
init();
draw();

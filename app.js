const startBtn = document.getElementById('start-btn');
startBtn.addEventListener('click', async () => {
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== 'granted') return;
    }
    if (navigator.geolocation) {
        navigator.geolocation.watchPosition((pos) => {
            document.getElementById('coord-val').innerText = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;
            document.getElementById('acc-val').innerText = `${Math.round(pos.coords.accuracy)}m`;
        }, null, { enableHighAccuracy: true });
    }
});
window.addEventListener('offline', () => document.getElementById('offline-badge').classList.remove('hidden'));
window.addEventListener('online', () => document.getElementById('offline-badge').classList.add('hidden'));
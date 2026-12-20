"""Generate original game audio without any third-party samples."""
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.signal import butter, sosfilt

RATE = 44100
rng = np.random.default_rng(41329)
root = Path(__file__).resolve().parents[1] / 'audio'

def time(seconds):
    return np.arange(round(seconds * RATE)) / RATE

def noise(t, low, high):
    x = sosfilt(butter(2, (low, high), fs=RATE, btype='bandpass', output='sos'),
                rng.standard_normal(t.size))
    return x / max(x.std(), .001)

def pulse(t, decay):
    return np.minimum(t / .004, 1) * np.exp(-t * decay)

def contact(seconds, band, decay):
    t = time(seconds)
    return noise(t, *band) * pulse(t, decay)

def layer(sound, delay, clip, gain):
    start = round(delay * RATE)
    length = min(len(clip), len(sound) - start)
    sound[start:start+length] += clip[:length] * gain

def save(group, name, x, peak):
    x = x * (peak / np.max(np.abs(x)))
    x[-441:] *= np.linspace(1, 0, 441)[:, None] if x.ndim == 2 else np.linspace(1, 0, 441)
    stereo = x.ndim == 2
    for ext, codec, quality in [('ogg', 'libvorbis', ['-q:a', '5']),
                                  ('m4a', 'aac', ['-b:a', '128k' if stereo else '80k'])]:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE),
                        '-ac', str(2 if stereo else 1), '-i', 'pipe:0', '-c:a', codec,
                        *quality, str(root / group / f'{name}.{ext}')],
                       input=x.astype('<f4').tobytes(), check=True)

def battlefield_foley():
    for name, count, duration in [('war-cry', 14, 1.85), ('war-cry-distant', 23, 2.4)]:
        bank = np.zeros(len(time(duration)))
        distant = name.endswith('distant')
        for i in range(count):
            t = time(rng.uniform(.48, .88))
            f0 = rng.uniform(87, 169)
            f = f0 * (1 + .23*np.sin(np.pi*t/t[-1]) - .19*t/t[-1])
            phase = np.cumsum(f + rng.uniform(2, 7)*np.sin(2*np.pi*t*rng.uniform(6, 11))) * 2*np.pi/RATE
            harmonics = sum(np.sin(k*phase)/k**.69 for k in range(1, 30))
            voice = harmonics + .22*noise(t, 240, 3800)
            resonances = sum(g*sosfilt(butter(2, band, fs=RATE, btype='bandpass', output='sos'), voice)
                             for band,g in [((310,520), .67), ((630,1000), 1), ((1250,1740), .62), ((2260,3100), .31)])
            env = np.clip(np.sin(np.pi*t/t[-1]), 0, 1)**1.35 * (.89+.11*np.sin(2*np.pi*13*t+i))
            layer(bank, .06+i*(.047 if distant else .061), resonances*env, rng.uniform(.38, .85))
        for at in np.linspace(.02, duration-.21, 17):
            layer(bank, at, contact(.17,(65,520),25), rng.uniform(.018,.09))
        if distant:
            reflection = bank.copy()
            for delay,gain in [(.075,.25),(.139,.16),(.22,.12)]:
                layer(bank,delay,reflection,gain)
            bank = sosfilt(butter(2, 2400, fs=RATE, output='sos'),bank)
        save('sfx',name,bank,.56)

    for name, size, decay in [('steel-glance', 1.12, 20), ('steel-heavy', .79, 11),
                              ('shield-wood', .67, 29), ('armor-rattle', 1.34, 39)]:
        t = time(.48)
        wood = name=='shield-wood'
        scale = .24 if wood else .54
        strike = contact(.13,(110,1000),32)
        x = np.zeros_like(t)
        layer(x,0,strike,.7 if wood else .33)
        layer(x,.002,contact(.08,(1700,7300),74),.31)
        partials = [685,1119,1633,2407,3161,4513,5911,7501]
        ring = sum(np.sin(2*np.pi*f*size*t+rng.uniform(0,np.pi))*pulse(t, decay+j*2)
                   / (1+j*.53) for j,f in enumerate(partials))
        layer(x,.004,ring,scale)
        layer(x,.022,contact(.125,(680,3100),32),.12)
        if name=='armor-rattle':
            for at in (.065,.105,.157,.203):
                layer(x,at,ring,.23)
        save('sfx',name,x,.49 if wood else .45)


if __name__ == '__main__' and '--foley' in sys.argv:
    battlefield_foley()
    raise SystemExit


for i, name in enumerate(('ui-click','ui-hover','confirm','cancel','menu-open','order-issued','denied')):
    x = np.zeros(len(time(.14 + i*.018)))
    layer(x, 0, contact(.11, (160+i*18, 1250+i*70), 33), .6)
    layer(x, .009, contact(.08, (900, 2900), 65), .21)
    if name in ('confirm','order-issued','menu-open'):
        layer(x, .047, contact(.12, (95, 530), 25), .52)
    save('sfx', name, x, .17 if name == 'ui-hover' else .34)

t = time(.38)
x = np.zeros_like(t)
layer(x, 0, contact(.085, (330, 2700), 47), .46)
layer(x, .012, np.sin(2*np.pi*(190*t+4*(1-np.exp(-40*t))))*pulse(t,34), .37)
layer(x, .024, noise(t, 1700, 6100)*np.exp(-((t-.075)/.061)**2), .28)
save('sfx','arrow-release',x,.48)
t = time(.47)
save('sfx','arrow-flight', noise(t, 950, 5400)*np.exp(-((t-.14)/.078)**2)
     + .17*noise(t, 280, 1100)*np.exp(-((t-.17)/.10)**2), .35)

x = np.zeros(len(time(2.05)))
for i in range(31):
    offset = rng.uniform(.025, 1.93)
    layer(x, offset, contact(.15,(52, 380),22), rng.uniform(.14,.43))
    layer(x, offset+.012, contact(.10,(540, 2240),41), rng.uniform(.025,.12))
for i in range(9):
    t = time(rng.uniform(.31,.7))
    f = rng.uniform(84,155)
    phase = 2*np.pi*(f*t + 5*np.sin(5*t)) + .27*np.sin(t*46+i)
    raw = sum(np.sin(k*phase) / k**.75 for k in range(1,25)) + .4*noise(t,500,2600)
    formants = sum(g*sosfilt(butter(2, band, fs=RATE,btype='bandpass',output='sos'),raw)
                   for g,band in [(1,(570,940)),(.8,(1030,1580)),(.4,(2100,3000))])
    layer(x, .11+i*.12, formants*np.sin(np.pi*t/(len(t)/RATE))**1.7, .25)
save('sfx','charge-pass',x,.60)

for i,(name,hz,band) in enumerate([
    ('region-woods',73.42,(380,1600)),('region-fort',65.41,(95,570)),
    ('region-dry',55,(250,1130)),('region-cold',61.74,(410,2400)),
    ('region-ruins',51.91,(160,680))]):
    t = time(32)
    # Stationary drone and slowly changing texture without a note sequence.
    osc = lambda f,p=0: np.sin(2*np.pi*(round(f*32)*t/32)+p)
    voices = .32*osc(hz)*(.76+.19*osc(1/32))+.17*osc(hz*1.5,1)+.12*osc(hz*2.006,2)
    air = noise(t,*band)
    edge = 2400
    blend = np.linspace(0,1,edge)
    air[-edge:] = air[-edge:]*(1-blend)+air[:edge]*blend
    air[:edge] = air[:edge]*blend+np.roll(air[-edge:],1)*(1-blend)
    bed = voices + (.12+.055*osc(2/32))*air
    for at in (6.3+i*.34, 20.6-i*.41):
        q=time(2.9)
        layer(bed,at,i*.03*contact(2.9,(90,420),2)+.12*np.sin(2*np.pi*hz*q)*pulse(q,2),.55)
    # Slight stereo movement with matching start/end and inaudible seams.
    x=np.column_stack([bed+.045*osc(hz*2.011,1),bed+.045*osc(hz*2.009,2)])
    ramp = np.clip(np.minimum(t,32-t)/.27,0,1)
    save('bgm',name,x*ramp[:,None],.24)

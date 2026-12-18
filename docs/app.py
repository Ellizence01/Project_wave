from flask import Flask, render_template, jsonify
from pathlib import Path
import math
import random
from datetime import datetime, timedelta, timezone

app = Flask(__name__)
# Coordinates from the Nov 17 wave_matching_and_bias_correction notebook.
POINTS = [(1, 12.5765, 96.9441, 'andaman'), (2, 12.3024, 100.6907, 'gulf'), (3, 8.2497, 97.8824, 'andaman'), (4, 10.5486, 100.2207, 'gulf'), (5, 10.4942, 102.0876, 'gulf'), (6, 8.4334, 101.6216, 'gulf'), (7, 8.4341, 103.4907, 'gulf'), (8, 10.5285, 97.4159, 'andaman')]

def quantile(sorted_values, p):
    i = (len(sorted_values)-1)*p
    j = int(i)
    return sorted_values[j] + (i-j)*(sorted_values[min(j+1,len(sorted_values)-1)]-sorted_values[j])

def get_demo_wave():
    """Independent synthetic reference distributions and 120 samples per buoy."""
    buoys = []
    for n, lat, lon, region in POINTS:
        rng = random.Random(420+n)
        base = 0.85 + 0.12*n + (0.22 if region == 'andaman' else 0)
        ref = sorted(round(max(0.1,base + rng.gauss(0,0.30)+0.17*math.sin(i/25)),3) for i in range(1000))
        levels = {f'P{q}': round(quantile(ref,q/100),3) for q in (90,95,99)}
        swh = [round(max(0.1,base+0.25*math.sin(i/7+n)+rng.gauss(0,.10)+0.95*math.exp(-((i-(72+n*3))/7)**2)),3) for i in range(120)]
        # Deliberately varied final sample to demonstrate every alert class.
        risk = [1,0,2,0,3,1,0,2][n-1]
        targets = [levels['P90']-.15,(levels['P90']+levels['P95'])/2,(levels['P95']+levels['P99'])/2,levels['P99']+.3]
        swh[-1] = round(max(.1,targets[risk]),3)
        buoys.append(dict(id=n,lat=lat,lon=lon,region=region,swh=swh,levels=levels,reference=ref,step_hours=3))
    # Anchor the synthetic series to the latest 3-hour slot in Thailand.
    now = datetime.now(timezone(timedelta(hours=7)))
    end = now.replace(hour=(now.hour // 3) * 3, minute=0, second=0, microsecond=0)
    start = end - timedelta(hours=3 * 119)
    return dict(buoys=buoys, step_hours=3, demo=True, start_time=start.isoformat())

@app.route('/')
def home():
    return render_template('home.html', portrait_exists=lambda name: (Path(app.static_folder) / name).is_file())

@app.route('/projectwave')
def projectwave():
    return render_template('projectwave.html', wave_data=get_demo_wave())

@app.route('/api/demo-wave')
def demo_wave():
    return jsonify(get_demo_wave())

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5002, debug=False)

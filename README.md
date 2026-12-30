# Environmental

Using AI to help the planet, and learning what AI can (and can't) do along the way.

## The idea

Air pollution and wildfire smoke affect people's health, but the numbers can be hard to read.
This project aims to turn open air quality data into plain advice anyone can use.

## Website

Search any city for current air quality, advice and a forecast. Once GitHub Pages is on, it lives at
https://northpeaklabs2027.github.io/Environmental/

The AI learning exercises are in `learn.html`. Run tests with `node --test tests/*.test.js`.

## Command line

Needs Python 3. Pass a latitude and longitude (this example is Vancouver):

    python3 air.py 49.28 -123.12

Data: [Open-Meteo](https://open-meteo.com/) air quality API. These are modelled estimates,
so check official local advisories for health decisions.

## Learning roadmap

| Step | Build | AI skill explored |
|---|---|---|
| 1 | Read current air quality (`air.py`) | AI as a coding partner: have it explain every line |
| 2 | Explain readings in plain language | Text generation and prompting |
| 3 | Chart trends over a week | Data analysis |
| 4 | Identify litter or smoke in photos | Image recognition |
| 5 | An assistant that checks the air and suggests what to do | Agents and tool use |

## Learning log

After each step, note what the AI did well, what it got wrong, and how you checked.

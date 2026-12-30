"""Show current air quality for a location."""
import json
import sys
from urllib.parse import urlencode
from urllib.request import urlopen

API = "https://air-quality-api.open-meteo.com/v1/air-quality"


def describe(aqi):
    """Turn a US Air Quality Index value into its category."""
    for limit, label in [(50, "Good"), (100, "Moderate"),
                         (150, "Unhealthy for sensitive groups"),
                         (200, "Unhealthy"), (300, "Very unhealthy")]:
        if aqi <= limit:
            return label
    return "Hazardous"


def main():
    if len(sys.argv) != 3:
        sys.exit("Usage: python3 air.py LATITUDE LONGITUDE")
    query = urlencode({"latitude": sys.argv[1], "longitude": sys.argv[2],
                       "current": "us_aqi,pm2_5"})
    with urlopen(f"{API}?{query}", timeout=10) as response:
        now = json.load(response)["current"]
    if now["us_aqi"] is None:
        sys.exit("No air quality reading for that location.")
    print(f"US AQI: {now['us_aqi']} ({describe(now['us_aqi'])})")
    print(f"PM2.5: {now['pm2_5']} µg/m³")


if __name__ == "__main__":
    main()

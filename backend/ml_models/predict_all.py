import os
import sys
import json
import pandas as pd
import numpy as np
import requests
from datetime import datetime
from tensorflow.keras.models import load_model
import joblib

os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'

model = load_model('./ml_models/stock_lstm_model.h5')
scaler = joblib.load('./ml_models/scaler.pkl')

def get_token():
    res = requests.post("https://dataapi.smtmcapital.com.np/smtm/auth/login", json={
        "username": "sid.thapa",
        "password": "xMMN#W5Z"
    })
    return res.json()['response']['token']

def get_stocks(token):
    res = requests.get("https://dataapi.smtmcapital.com.np/smtm/live/stock-live-v2", headers={
        "Authorization": f"Bearer {token}"
    })
    stocks = res.json()['data']
    return [stock['symbol'] for stock in stocks]

def fetch_historical_data(token, symbol):
    res = requests.get(f"https://dataapi.smtmcapital.com.np/smtm/historical/stock-data?symbol={symbol}&page=0", headers={
        "Authorization": f"Bearer {token}"
    })
    return res.json()['data']

token = get_token()
symbols = get_stocks(token)

recommendations = []
today = datetime.today().strftime('%Y-%m-%d')

for symbol in symbols:
    try:
        print(f"Now predicting: {symbol}...", file=sys.stderr, flush=True)

        data = fetch_historical_data(token, symbol)
        df = pd.DataFrame(data)

        if len(df) < 10:
            print(f"Skipping {symbol}, not enough data.", file=sys.stderr, flush=True)
            continue

        df['date'] = pd.to_datetime(df['date'])
        df.sort_values('date', inplace=True)
        df['pct_change'] = df['closingPrice'].pct_change() * 100
        df.dropna(inplace=True)

        features = ['open', 'high', 'low', 'closingPrice', 'numOfTransactions']
        df[features] = scaler.transform(df[features])

        sequence = df[features].iloc[-10:].values.reshape(1, 10, len(features))

        pred = model.predict(sequence, verbose=0)
        label_map = {0: 'Sell', 1: 'Hold', 2: 'Buy'}

        prediction_label = label_map[np.argmax(pred, axis=1)[0]]

        recommendations.append({
            "symbol": symbol,
            "recommendation": prediction_label,
            "date": today
        })

    except Exception as e:
        print(f"Skipping {symbol} due to error: {e}", file=sys.stderr, flush=True)

print(json.dumps(recommendations))

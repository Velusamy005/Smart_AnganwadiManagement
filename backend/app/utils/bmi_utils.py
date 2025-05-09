import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, '../data')

def load_zscores(sex):
    filename = "Boys ZScore compressed.csv" if sex.lower() == 'male' else "Girls ZScore compressed.csv"
    filepath = os.path.join(DATA_DIR, filename)
    df = pd.read_csv(filepath)
    df.columns = df.columns.str.strip()  # ✅ Remove leading/trailing spaces from column names
    print("Loaded columns:", df.columns.tolist())  # 🔍 Check real column names

    return df

def calculate_bmi(weight_kg, height_cm):
    height_m = height_cm / 100
    return round(weight_kg / (height_m ** 2), 2)

def get_bmi_status(age_years, sex, bmi):
    try:
        age_months = round(age_years * 12)
        if age_months < 0 or age_months > 60:
            return "Age out of supported range (0–5 years)"

        df = load_zscores(sex)
        row = df[df['Month'] == age_months]

        if row.empty:
            return "No WHO data for this age in months"

        row = row.iloc[0]

        # Now safe to access these columns
        if bmi < row['-3 SD']:
            return 'Severely Underweight'
        elif bmi < row['-2 SD']:
            return 'Underweight'
        elif bmi <= row['+1 SD']:
            return 'Normal'
        elif bmi <= row['+2 SD']:
            return 'Overweight'
        else:
            return 'Obese'

    except Exception as e:
        return f"Error in BMI classification: {str(e)}"

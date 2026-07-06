import requests
import tabula
import pandas as pd
from io import BytesIO

# 1. Download the monthly WPI PDF
url = "https://eaindustry.nic.in/pdf_files/cmonthly.pdf"
resp = requests.get(url)
resp.raise_for_status()
pdf_data = BytesIO(resp.content)

# 2. Extract tables from PDF
dfs = tabula.read_pdf(pdf_data, pages="all", multiple_tables=True)

# 3. Search for Maize row in each table
rows = []
for df in dfs:
    df = df.rename(columns=lambda c: str(c).strip())
    for idx, row in df.iterrows():
        if 'Maize' in row.astype(str).values:
            rows.append(row)

# 4. Compile rows into final CSV
data = []
for row in rows:
    # Assume format: Month | Maize | ... Year columns?
    month = row['Month']  # adjust as needed
    wpi = row['Maize']
    year = row.get('Year', None)
    data.append({'Year': year, 'Month': month, 'WPI': wpi})

df_out = pd.DataFrame(data).dropna()
df_out.to_csv('maize_wpi_2020_2025.csv', index=False)
print("CSV saved: maize_wpi_2020_2025.csv")

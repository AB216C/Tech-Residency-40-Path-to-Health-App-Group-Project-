FROM python:3.12-slim

WORKDIR /app

# requirements.txt is inside Backend/ (our build context)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# copy the Backend source
COPY . .

EXPOSE 5500
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "5500"]

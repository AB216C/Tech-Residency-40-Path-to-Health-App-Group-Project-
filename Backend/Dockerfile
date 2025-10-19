FROM python:3.12-slim

WORKDIR /app

# copy and install deps
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# copy the app package
COPY app ./app

EXPOSE 5500
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "5500"]

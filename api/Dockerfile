FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt /app/requirements.txt
RUN pip install --no-cache-dir -r /app/requirements.txt

COPY app /app/app
COPY tests /app/tests

# The tests import the app settings. These values exist for this step only.
RUN DATABASE_URL=postgresql://build@127.0.0.1:1/build API_KEY_ENCRYPTION_KEY=build-test-only MONERO_DAEMON_URL=http://127.0.0.1:1 \
    python -m unittest discover -s /app/tests -p "test_*.py"

EXPOSE 8000

CMD ["/bin/sh", "-c", "gunicorn app.main:app -k uvicorn.workers.UvicornWorker -b 0.0.0.0:8000 -w ${GUNICORN_WORKERS:-2}"]

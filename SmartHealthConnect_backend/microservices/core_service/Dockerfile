# Use the official Python image as the base image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the requirements file and install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the application code
COPY . .

# ENV PYTHONPATH=/app/core_service
# Expose the port that FastAPI runs on
ENV PORT=8080
EXPOSE 8080

# Run the database initialization script during the build process
# Ensure db_init.py is idempotent (can be run multiple times safely)
# RUN python -m app.config.db_init

# Run the FastAPI application for production
# Cloud Run sets the PORT environment variable, typically to 8080.
# Your application should listen on the value of this variable.
# If you explicitly set 8000 in Cloud Run config, then 8000 is fine.
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]
# Base image
FROM eclipse-temurin:17-jdk-alpine

# App directory inside container
WORKDIR /app

# Copy jar file
COPY target/*.jar app.jar

# Expose port
EXPOSE 8080

# Run the app
ENTRYPOINT ["java", "-jar", "app.jar"]

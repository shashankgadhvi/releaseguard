# Stage 1 — Build the JAR using Maven
# We use a Maven image that already has Java 21 installed
FROM maven:3.9.6-eclipse-temurin-21 AS build

# Set working directory inside the container
WORKDIR /app

# Copy pom.xml first — Docker caches this layer separately.
# If only source code changes, Maven doesn't re-download dependencies.
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy source code and build the JAR
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2 — Run the JAR in a lightweight Java image
# We don't need Maven at runtime — just the JRE
FROM eclipse-temurin:21-jre

WORKDIR /app

# Copy the built JAR from Stage 1
COPY --from=build /app/target/*.jar app.jar

# Expose port 8080
EXPOSE 8080

# Start the app with the 'prod' Spring profile active
# This tells Spring Boot to load application-prod.properties
ENTRYPOINT ["java", "-Dspring.profiles.active=prod", "-jar", "app.jar"]

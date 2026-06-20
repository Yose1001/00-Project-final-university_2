# ---- Build stage: compile the Spring Boot jar ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

# Cache dependencies first (only re-download when pom.xml changes)
COPY pom.xml .
RUN mvn -B -q dependency:go-offline

# Build the application
COPY src ./src
RUN mvn -B -q clean package -DskipTests

# ---- Runtime stage: small JRE image ----
FROM eclipse-temurin:21-jre AS runtime
WORKDIR /app

# Copy the fat jar produced above (artifactId-version from pom.xml)
COPY --from=build /app/target/rmu-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 9091
ENTRYPOINT ["java", "-jar", "app.jar"]

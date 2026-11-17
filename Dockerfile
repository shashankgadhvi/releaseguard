FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn clean package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", \
  "-Dspring.datasource.url=jdbc:postgresql://dpg-dbubfu0m7kps73btcfag-a.singapore-postgres.render.com:5432/releaseguard", \
  "-Dspring.datasource.username=releaseguard_user", \
  "-Dspring.datasource.password=pKuY5czNXHIU7UvdC5R55hMqJFMsllqx", \
  "-Dspring.datasource.driver-class-name=org.postgresql.Driver", \
  "-Dspring.jpa.hibernate.ddl-auto=update", \
  "-Dserver.port=8080", \
  "-jar", "app.jar"]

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
  "-Dspring.datasource.url=SPRING_DATASOURCE_URL, \
  "-Dspring.datasource.username=SPRING_DATASOURCE_USERNAME, \
  "-Dspring.datasource.password=SPRING_DATASOURCE_PASSWORD, \
  "-Dspring.datasource.driver-class-name=org.postgresql.Driver", \
  "-Dspring.jpa.hibernate.ddl-auto=update", \
  "-Dserver.port=8080", \
  "-jar", "app.jar"]
